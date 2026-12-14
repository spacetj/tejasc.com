// Hand-built, nine-row display lettering, drawn in SVG grid units. No font download.
;(function (root) {
  'use strict'
  const letters = {
    A: '1c 3e 77 63 63 7f 7f 63 63',
    B: '7e 7f 63 63 7e 63 63 7f 7e',
    C: '1e 3f 73 60 60 60 73 3f 1e',
    D: '7c 7e 67 63 63 63 67 7e 7c',
    E: '7f 7f 60 60 7c 60 60 7f 7f',
    F: '7f 7f 60 60 7c 7c 60 60 60',
    G: '1e 3f 73 60 6f 63 73 3f 1e',
    H: '63 63 63 7f 7f 63 63 63 63',
    I: 'f f 6 6 6 6 6 f f',
    J: '1f 1f 06 06 06 06 66 7e 3c',
    K: '63 67 6e 7c 78 7c 6e 67 63',
    L: '60 60 60 60 60 60 60 7f 7f',
    M: '183 1c7 1ef 1ff 1bb 193 183 183 183',
    N: '63 73 7b 7b 6f 6f 67 63 63',
    O: '1c 3e 77 63 63 63 77 3e 1c',
    P: '7e 7f 63 63 7f 7e 60 60 60',
    Q: '3c 7e e7 c3 c3 cb ef 7e 3b',
    R: '7e 7f 63 63 7f 7e 6e 67 63',
    S: '3e 7f 63 78 3e 0f 63 7f 3e',
    T: 'ff ff 18 18 18 18 18 18 18',
    U: '63 63 63 63 63 63 77 3e 1c',
    V: '63 63 63 63 63 77 36 3e 1c',
    W: '183 183 183 193 1bb 1ff 1ef 1c7 183',
    X: '63 63 77 3e 1c 3e 77 63 63',
    Y: 'c3 c3 e7 7e 3c 18 18 18 18',
    Z: '7f 7f 07 0e 1c 38 70 7f 7f',
    d: '03 03 3f 7f 63 63 63 7f 3f',
    e: '00 00 3e 7f 63 7f 60 7f 3e',
    x: '00 00 63 77 3e 1c 3e 77 63',
    0: '3e 7f 63 67 6b 73 63 7f 3e',
    1: '6 e e 6 6 6 6 f f',
    2: '3e 7f 63 07 0e 1c 38 7f 7f',
    3: '7e 7f 03 03 1e 03 03 7f 7e',
    4: '06 0e 1e 36 66 7f 7f 06 06',
    5: '7f 7f 60 7e 7f 03 63 7f 3e',
    6: '1e 3e 60 7e 7f 63 63 7f 3e',
    7: '7f 7f 03 07 0e 1c 38 30 30',
    8: '3e 7f 63 63 3e 63 63 7f 3e',
    9: '3e 7f 63 63 7f 3f 03 3e 3c',
    '?': '3e 7f 63 07 0e 0c 00 0c 0c',
    '!': '3 3 3 3 3 3 0 3 3',
    "'": '3 3 1 2 0 0 0 0 0',
    '"': '1b 1b 09 12 0 0 0 0 0',
    ',': '0 0 0 0 0 0 3 3 2',
    '.': '0 0 0 0 0 0 0 3 3',
    ':': '0 0 3 3 0 0 3 3 0',
    '-': '0 0 0 0 1f 1f 0 0 0',
    '/': '03 03 06 0e 1c 38 30 60 60',
    '(': '3 7 e c c c e 7 3',
    ')': 'c e 7 3 3 3 7 e c',
    '&': '38 7c 6c 38 7b 6f 66 7f 3b',
    '+': '0 0 0c 0c 3f 3f 0c 0c 0',
  }
  function pixelRun(label, gap = 1, brand = false) {
    const value = (brand ? label : label.toUpperCase())
      .replace(/[‘’]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/[–—‑]/g, '-')
    let pos = 0,
      d = ''
    for (const ch of value) {
      if (ch === ' ') {
        pos += 3 + gap
        continue
      }
      if (!Object.hasOwn(letters, ch))
        throw Error(
          'Use simple English letters and punctuation in the pixel title. Unsupported character ' + ch,
        )
      const rows = letters[ch].split(' ').map((v) => parseInt(v, 16))
      const width = Math.max(...rows).toString(2).length
      rows.forEach((row, y) => {
        for (const run of row.toString(2).padStart(width, '0').matchAll(/1+/g)) {
          d += 'M' + (pos + run.index) + ' ' + y + 'h' + run[0].length + 'v1h-' + run[0].length + 'z'
        }
      })
      pos += width + gap
    }
    return { d, width: pos - gap }
  }
  root.DexPixel = pixelRun
  if (typeof module !== 'undefined') module.exports = pixelRun
})(globalThis)
