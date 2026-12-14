const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const sharp = require('sharp')
const { deck, altTexts } = require('../templates/layout')
const style = require('../brand/style.json')
const example = require('../posts/001-burnout/entry.json')
const blank = require('../templates/entry.json')
const root = path.resolve(__dirname, '..')
const post = path.join(root, 'posts/001-burnout')
const load = (f) => fs.readFileSync(f, 'utf8')
function walk(dir) {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((it) => (it.isDirectory() ? walk(path.join(dir, it.name)) : [path.join(dir, it.name)]))
}
function luminance(hex) {
  const rgb = hex
    .slice(1)
    .match(/../g)
    .map((x) => parseInt(x, 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]
}
const c = style.colours
for (const [fg, bg] of [
  ['paper', 'night'],
  ['cream', 'night'],
  ['cyan', 'night'],
  ['muted', 'night'],
  ['mint', 'night'],
  ['mint', 'ink'],
]) {
  const ratio = (luminance(c[fg]) + 0.05) / (luminance(c[bg]) + 0.05)
  assert(ratio >= 4.5, fg + ' on ' + bg)
  console.log('Contrast', fg, bg, ratio.toFixed(1))
}
const seed = JSON.parse(
  load(path.join(post, 'Studio.html')).match(
    /<script id="seed" type="application\/json">([\s\S]*?)<\/script>/,
  )[1],
)
assert.deepEqual(seed.entry, example)
assert.deepEqual(seed.style, style)
assert.equal(seed.caption, load(path.join(post, 'caption.txt')))
assert.equal(altTexts(example, style.support).length, 5)
assert.equal(blank.status, 'draft')
assert.equal(blank.publication, undefined)
assert.deepEqual(blank.actions.map((a) => a.title), example.actions.map((a) => a.title))
const slides = (diff = {}, branded = true, shared = false) =>
  deck({ ...example, ...diff }, style, seed.images, branded, shared)
const normal = slides()
assert.equal(normal.length, 5)
assert(!/burn[ -]?out/i.test(altTexts(example, style.support)[0]))
assert(normal[1].includes('Burnout') && normal[1].includes('medical diagnosis'))
assert.equal(example.number, '001')
assert.equal(example.motif, 'coffee')
assert(!/obsessive.compulsive|\bOCD\b|lock(ed)? door|anhedonia|guitar|band practice|major depressive/i.test(seed.caption))
assert(seed.caption.trim().length <= 2200)
assert(!seed.caption.match(/\[[^\]]+\]\(/))
assert.notEqual(slides({ motif: 'dots' })[0], normal[0])
assert(normal[2].includes('regular breaks') && normal[3].includes('Check in privately'))
assert(normal[4].includes('qualified mental health professional'))
assert(normal.every((s, i) => s.includes('0' + (i + 1) + ' / 05')))
assert.equal(slides({ actions: undefined }).length, 3)
assert.throws(() => slides({ actions: [example.actions[0]] }), /both action/)
assert.throws(() => slides({ actions: [{...example.actions[0], quote:'big '.repeat(50)},example.actions[1]] }), /Shorten/)
assert.equal(slides({}, true, true)[4], slides({ number: '007' }, true, true)[4])
assert(!slides({}, false).some((svg) => svg.includes('DSMdex') || svg.includes('id="symbol"')))
assert.throws(() => slides({ meaning: 'More details '.repeat(100) }), /Shorten/)
assert.throws(() => slides({ signs: ['too few'] }), /exactly three/)
assert.throws(() => slides({ condition: 'one\ntwo\nthree' }), /two lines/)
assert.throws(() => slides({ number: '12' }), /three-digit/)
assert.throws(() => slides({ artAlt: '' }), /Complete/)
assert(!slides({ artAlt: '<script> test & </script>' }).join('').includes('<script>'))
for (const motif of ['moon', 'heart', 'key', 'spark', 'dots', 'music', 'coffee'])
  assert.equal(slides({ motif }).length, 5)
const files = walk(root)
for (const file of files.filter((f) => f.endsWith('.md'))) {
  for (const link of load(file).matchAll(/\]\(([^)]+)\)/g)) {
    if (link[1].startsWith('https://')) continue
    if (link[1].startsWith('tel:')) {
      assert.match(link[1], /^tel:\+[1-9]\d{6,14}(?:\?[^\s]*)?$/, file + ' has an invalid phone link')
      continue
    }
    assert(fs.existsSync(path.resolve(path.dirname(file), link[1])), file + ' links to ' + link[1])
  }
}
async function check() {
  for (const file of files.filter((f) => f.endsWith('.png'))) {
    const m = await sharp(file).metadata()
    if (/\/0[12345]-[^/]+\.png$/.test(file)) assert.deepEqual([m.width, m.height], [1080, 1350], file)
    if (path.basename(file) === 'preview.png') {
      // New posts use five slides. Archived drafts may use the earlier three-slide format.
      const count = fs.readdirSync(path.dirname(file)).filter((name) => /^\d\d-.*\.png$/.test(name)).length
      if (file.startsWith(path.join(root, 'posts') + path.sep)) assert.equal(count, 5, file)
      else assert([3, 5].includes(count), file)
      assert.deepEqual([m.width, m.height], [12 + 372 * count, 474], file)
    }
  }
  const src = load(path.join(post, 'sources.md'))
  assert(src.includes('healthdirect.gov.au') && src.includes('who.int') && src.includes('mayoclinic.org'))
  for (const text of altTexts(example, style.support))
    assert(load(path.join(post, 'alt-text.txt')).includes(text))
  console.log(
    'PASS · PNG dimensions, image descriptions, template limits, shared slide, brand switch, local links and example consistency',
  )
}
check().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
