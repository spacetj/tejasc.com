// Optional offline integration tests using the workspace's Puppeteer development dependency.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const puppeteer = require('puppeteer')
const folder = path.resolve(__dirname, '../posts/001-burnout')
const original = fs.readFileSync(path.join(folder, 'Studio.html'), 'utf8')
const edit = (page, id, value) =>
  page.evaluate(
    ({ id, value }) => {
      const node = document.getElementById(id)
      node.value = value
      node.dispatchEvent(new Event('input', { bubbles: true }))
      return new Promise((done) =>
        requestAnimationFrame(() => done(document.getElementById('status').textContent)),
      )
    },
    { id, value },
  )
async function run() {
  const browser = await puppeteer.launch({
    headless: 'shell',
    timeout: 12000,
    args: ['--disable-background-networking'],
  })
  try {
    let errors = []
    async function open(html, width, height) {
      const page = await browser.newPage()
      page.on('pageerror', (e) => errors.push(e.message))
      page.on('request', (req) => {
        if (req.url().startsWith('http')) errors.push('Network request detected')
      })
      await page.setOfflineMode(true)
      await page.setViewport({ width, height })
      await page.setContent(html, { waitUntil: 'load', timeout: 12000 })
      assert.deepEqual(errors, [])
      const widths = await page.evaluate(async () => {
        const previews = [...document.querySelectorAll('.art img')]
        await Promise.all(previews.map((p) => p.decode()))
        return {
          dims: previews.map((p) => [p.naturalWidth, p.naturalHeight]),
          overflow: document.documentElement.scrollWidth > innerWidth,
        }
      })
      assert.deepEqual(widths, {
        dims: [
          [1080, 1350],
          [1080, 1350],
          [1080, 1350],
          [1080, 1350],
          [1080, 1350],
        ],
        overflow: false,
      })
      return page
    }
    const page = await open(original, 1440, 990)
    if (process.env.PROOF_DIR)
      await page.screenshot({ path: path.join(process.env.PROOF_DIR, 'studio-test.png') })
    assert.equal(await page.$eval('#motif', (n) => n.value), 'coffee')
    await page.click('.art')
    assert(await page.evaluate(() => document.getElementById('detail').open))
    await page.click('#close')
    const tooLong = await edit(page, 'sign0', 'word '.repeat(30))
    assert.match(tooLong, /short line/)
    assert(await page.$eval('#json', (n) => n.disabled))
    assert.match(await edit(page, 'sign0', 'I feel drained before opening time.'), /5 slides fit/)
    assert.match(await edit(page, 'number', '008'), /5 slides fit/)
    assert.match(await edit(page, 'scene0quote', 'Could someone cover the morning rush?'), /5 slides fit/)
    await page.click('#branded')
    await page.waitForFunction(() => !document.getElementById('json').disabled)
    assert.equal(
      await page.evaluate(() => svgs.some((s) => s.includes('DSMdex') || s.includes('id="symbol"'))),
      false,
    )
    const output = await page.evaluate(async () => {
      const files = [],
        track = URL.createObjectURL.bind(URL)
      URL.createObjectURL = (blob) => {
        files.push(blob)
        return track(blob)
      }
      HTMLAnchorElement.prototype.click = function () {}
      await exportPNG(0)
      document.querySelector('.exports button:nth-child(2)').click()
      document.getElementById('save-copy').click()
      const png = await files[0].arrayBuffer()
      return {
        sig: [...new Uint8Array(png, 0, 8)],
        dims: [new DataView(png).getUint32(16), new DataView(png).getUint32(20)],
        svg: (await files[1].text()).slice(0, 140),
        html: await files[2].text(),
      }
    })
    assert.deepEqual(output.sig, [137, 80, 78, 71, 13, 10, 26, 10])
    assert.deepEqual(output.dims, [1080, 1350])
    assert.match(output.svg, /svg xmlns/)
    const mobile = await open(output.html, 390, 844)
    assert.equal(await mobile.$eval('#number', (n) => n.value), '008')
    assert.equal(await mobile.$eval('#branded', (n) => n.checked), false)
    assert.equal(await mobile.$eval('#sign0', (n) => n.value), 'I feel drained before opening time.')
    if (process.env.PROOF_DIR)
      await mobile.screenshot({ path: path.join(process.env.PROOF_DIR, 'studio-mobile-test.png') })
    assert.equal(await mobile.$eval('#scene0quote', (n) => n.value), 'Could someone cover the morning rush?')
    const art = await mobile.$('#art')
    await art.uploadFile(path.resolve(__dirname, '../brand/conversation.png'))
    await mobile.waitForFunction(() => document.querySelector('#artAlt').value === '')
    await edit(mobile, 'artAlt', 'A room for a conversation.')
    assert.equal(await mobile.evaluate(() => state.entry.art), 'conversation.png')
    assert.deepEqual(errors, [])
    console.log(
      'PASS · desktop, mobile, all five slides, disclosure, overflow, branding, saved copy, scene, alt text, PNG and SVG',
    )
  } finally {
    await browser.close()
  }
}
run().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
