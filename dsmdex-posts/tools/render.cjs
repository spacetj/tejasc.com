// Run from dsmdex-posts. All paths inside a post are relative to its entry file.
const fs = require('node:fs')
const path = require('node:path')
const sharp = require('sharp')
const { deck, altTexts } = require('../templates/layout.js')
const base = path.resolve(__dirname, '..')
const style = require('../brand/style.json')
const entryDir = path.resolve(
  process.argv.slice(2).find((x) => !x.startsWith('--')) || path.join(base, 'posts/001-burnout'),
)
const read = (file) => fs.readFileSync(file, 'utf8')
const e = JSON.parse(read(path.join(entryDir, 'entry.json')))
function picture(file) {
  const data = fs.readFileSync(file)
  const mime = { '.png': 'png', '.jpg': 'jpeg', '.jpeg': 'jpeg', '.webp': 'webp' }[
    path.extname(file).toLowerCase()
  ]
  if (!mime) throw Error('Use PNG, JPG or WebP images.')
  return 'data:image/' + mime + ';base64,' + data.toString('base64')
}
if (path.basename(e.art) !== e.art)
  throw Error('Place the illustration beside entry.json and supply its filename.')
const images = {
  art: picture(path.join(entryDir, e.art)),
  support: picture(path.join(base, 'brand/conversation.png')),
  logo: picture(path.join(base, 'brand/selected-logo.png')),
}
for (const [i, a] of (e.actions || []).entries()) {
  if (!a.art || path.basename(a.art) !== a.art) throw Error('Keep action illustrations beside entry.json.')
  images['scene' + i] = picture(path.join(entryDir, a.art))
}
const names = ['01-experience', '02-explanation',
  ...(e.actions ? ['03-prevention', '04-helping-others', '05-support'] : ['03-support'])]
async function render(branded) {
  const dir = path.join(entryDir, branded ? 'slides' : 'unbranded')
  const svgs = deck(e, style, images, branded)
  fs.mkdirSync(dir, { recursive: true })
  const pages = []
  for (const [i, svg] of svgs.entries()) {
    const png = await sharp(Buffer.from(svg)).png().toBuffer()
    await fs.promises.writeFile(path.join(dir, names[i] + '.png'), png)
    const info = await sharp(png).metadata()
    if (info.width !== 1080 || info.height !== 1350) throw Error('Wrong export size')
    pages.push({ input: await sharp(png).resize(360, 450).png().toBuffer(), left: 12 + i * 372, top: 12 })
  }
  await sharp({ create: { width: 12 + 372 * svgs.length, height: 474, channels: 3, background: '#E9EBF4' } })
    .composite(pages)
    .png()
    .toFile(path.join(dir, 'preview.png'))
  console.log('Wrote ' + svgs.length + ' slides at 1080 × 1350 and a phone-size proof in ' + dir)
}
async function main() {
  await render(true)
  await render(false)
  if (process.argv.includes('--shared')) {
    const standard = deck(e, style, images, true, true).at(-1)
    await sharp(Buffer.from(standard)).png().toFile(path.join(base, 'templates', names.at(-1) + '.png'))
  }
  fs.writeFileSync(
    path.join(entryDir, 'alt-text.txt'),
    altTexts(e, style.support)
      .map((t, i) => 'Slide ' + (i + 1) + '\n' + t)
      .join('\n\n') + '\n',
  )
  if (fs.existsSync(path.join(base, 'templates/studio.html.in'))) {
    const captionFile = path.join(entryDir, 'caption.txt')
    const caption = fs.existsSync(captionFile) ? read(captionFile) : ''
    const data = JSON.stringify({ entry: e, style, images, caption, branded: true }).replaceAll(
      '<',
      '\\u003c',
    )
    let html = read(path.join(base, 'templates/studio.html.in'))
    for (const [token, file] of [
      ['%%FONT%%', 'lettering.js'],
      ['%%LAYOUT%%', 'layout.js'],
    ]) {
      html = html.replace(token, () => read(path.join(base, 'templates', file)))
    }
    html = html.replace('%%DATA%%', () => data)
    fs.writeFileSync(path.join(entryDir, 'Studio.html'), html)
  }
}
main().catch((e) => {
  console.error(e.message)
  process.exitCode = 1
})
