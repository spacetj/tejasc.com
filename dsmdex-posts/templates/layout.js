// Shared carousel templates for the offline editor and the local exporter.
;(function (root) {
  'use strict'
  const run = typeof module === 'undefined' ? root.DexPixel : require('./lettering.js')
  const escape = (s) =>
    String(s)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
  const widthMap = {}
  const widths = {
    222: "ilj'’‘",
    278: ' It!,.:;[]f',
    333: 'r-()“”',
    355: '"',
    500: 'cksvxyzJ',
    556: 'abdeghnopqu0123456789?$',
    583: '+<=>',
    611: 'FTZ',
    667: 'ABEKPSVXY&',
    722: 'CDGHNUw',
    778: 'OQ',
    833: 'mM%',
    944: 'W',
    1000: '—…',
  }
  for (const [w, chars] of Object.entries(widths)) for (const c of chars) widthMap[c] = Number(w)
  Object.assign(widthMap, { L: 556, R: 722 })
  function width(s, size) {
    return ([...s].reduce((n, c) => n + (widthMap[c] || 750), 0) * size) / 1000
  }
  // Wrap by word, balancing short final lines. Reject instead of truncating copy.
  function lines(value, maxWidth, maxLines, size, label) {
    const result = []
    for (const paragraph of value.trim().split(/\n+/)) {
      const words = paragraph.trim().split(/\s+/)
      let row = ''
      for (const word of words) {
        if (width(word, size) > maxWidth) throw Error('Shorten a long word in ' + label + '.')
        const next = row ? row + ' ' + word : word
        if (row && width(next, size) > maxWidth) {
          result.push(row)
          row = word
        } else row = next
      }
      if (row) result.push(row)
      if (result.length > maxLines)
        throw Error('Shorten ' + label + '. It needs to fit ' + maxLines + ' lines.')
    }
    for (let i = result.length - 1; i > 0; i--) {
      const prev = result[i - 1].split(' ')
      while (width(result[i], size) < maxWidth * 0.6 && prev.length > 1) {
        const cand = prev[prev.length - 1] + ' ' + result[i]
        if (width(cand, size) > width(result[i - 1], size)) break
        prev.pop()
        result[i] = cand
        result[i - 1] = prev.join(' ')
      }
    }
    return result
  }
  const R = (x, y, w, h, c) =>
    '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '"/>'
  const path = (d, c, t = '') => '<path fill="' + c + '" d="' + d + '" ' + t + '/>'
  function pixel(s, x, y, w, h, c, opts = {}) {
    const glyph = run(s, opts.gap ?? 1, opts.brand)
    let sx = Math.min(w / glyph.width, (h / 9) * (opts.stretch ?? 1))
    if (sx < (h / 9) * 0.76) throw Error('Shorten the pixel heading or move words to the next line.')
    if (opts.end) x -= glyph.width * sx
    return path(
      glyph.d,
      c,
      'shape-rendering="crispEdges" transform="translate(' +
        Math.round(x) +
        ' ' +
        y +
        ') scale(' +
        sx +
        ' ' +
        h / 9 +
        ')"',
    )
  }
  function text(s, x, y, size, fill, weight = 400, align = 'start', tracking = 0) {
    return (
      '<text x="' +
      x +
      '" y="' +
      y +
      '" text-anchor="' +
      align +
      '" fill="' +
      fill +
      '" font-family="Arial, Helvetica, sans-serif" font-size="' +
      size +
      '" font-weight="' +
      weight +
      '" letter-spacing="' +
      tracking +
      '">' +
      escape(s) +
      '</text>'
    )
  }
  function para(s, x, y, w, sz, lead, n, c, label) {
    return lines(s, w - 14, n, sz, label)
      .map((v, i) => text(v, x, y + lead * i, sz, c))
      .join('')
  }
  function block(x, y, w, h, s, c) {
    const d =
      'M' +
      (x + 2 * s) +
      ' ' +
      y +
      'h' +
      (w - 4 * s) +
      'v' +
      s +
      'h' +
      s +
      'v' +
      s +
      'h' +
      s +
      'v' +
      (h - 4 * s) +
      'h-' +
      s +
      'v' +
      s +
      'h-' +
      s +
      'v' +
      s +
      'h-' +
      (w - 4 * s) +
      'v-' +
      s +
      'h-' +
      s +
      'v-' +
      s +
      'h-' +
      s +
      'v-' +
      (h - 4 * s) +
      'h' +
      s +
      'v-' +
      s +
      'h' +
      s +
      'Z'
    return path(d, c)
  }
  // Hand-drawn miniature illustrations for recurring cues.
  const sprites = {
    coffee: [
      '    y  y       ',
      '   y  y        ',
      '    y  y       ',
      '               ',
      ' yyyyyyyyyyyyy ',
      ' yyyyyyyyyy  yy',
      ' yyyyyyyyyy  yy',
      ' yyyyyyyyyyyyy ',
      '  yyyyyyyy     ',
      '   yyyyyy      ',
    ],
    music: [
      '         yyyy  ',
      '    yyyyyyyyy  ',
      '    yyyyy  yy  ',
      '    yy     yy  ',
      '    yy     yy  ',
      '    yy   yyyy  ',
      '  yyyy  yyyyy  ',
      ' yyyyy   yyy   ',
      '  yyy          ',
    ],
    key: [
      '  yyyy         ',
      ' yyyyyy        ',
      'yy    yy       ',
      'yy    yyyyyyyyy',
      'yy    yyyyyyyyy',
      ' yyyyyy   yy yy',
      '  yyyy    yy   ',
    ],
    loop: [
      '   cccccc   ',
      '  cccccccc  ',
      ' cc      cc ',
      'cc        cc',
      'cc     c  cc',
      'cc     ccccc',
      'cc      ccc ',
      ' cc      c  ',
      '  cccccc    ',
      '   ccccc    ',
    ],
    clock: [
      '   rrrrr   ',
      '  rrrrrrr  ',
      ' rr  r  rr ',
      'rr   r   rr',
      'rr   r   rr',
      'rr   rrr rr',
      'rr    rr rr',
      'rr       rr',
      ' rr     rr ',
      '  rrrrrrr  ',
      '   rrrrr   ',
    ],
    arrow: [
      '     c   ',
      '     cc  ',
      '      cc ',
      'ccccccccc',
      'ccccccccc',
      '      cc ',
      '     cc  ',
      '     c   ',
    ],
    bubble: [
      '  nnnnnnnnnnnnnnnnnnn  ',
      ' nnnnnnnnnnnnnnnnnnnnn ',
      'nnnnnnnnnnnnnnnnnnnnnnn',
      'nnnnnnnnnnnnnnnnnnnnnnn',
      'nnnnnnnnnnnnnnnnnnnnnnn',
      'nnnnnnnnnnnnnnnnnnnnnnn',
      'nnnnnnnnnnnnnnnnnnnnnnn',
      'nnnnnnnnnnnnnnnnnnnnnnn',
      'nnnnnnnnnnnnnnnnnnnnnnn',
      'nnnnnnnnnnnnnnnnnnnnnnn',
      'nnnnnnnnnnnnnnnnnnnnnnn',
      'nnnnnnnnnnnnnnnnnnnnnnn',
      ' nnnnnnnnnnnnnnnnnnnnn ',
      '  nnnnnnnnnnnnnnnnnnn  ',
      '   nnnnnn              ',
      '   nnnn                ',
      '   nn                  ',
    ],
    quote: ['  nn   nn', ' nn   nn ', 'nn   nn  ', 'nnnn nnnn', 'nnnn nnnn', 'nnnn nnnn'],
    spark: [
      '       y       ',
      '      yyy      ',
      '      yyy      ',
      '    yyyyyyy    ',
      ' yyyyyyyyyyyyy ',
      '    yyyyyyy    ',
      '      yyy      ',
      '      yyy      ',
      '       y       ',
    ],
    moon: [
      '    yyyy       ',
      '   yyyy        ',
      '  yyyy         ',
      '  yyyy         ',
      '  yyyy     y   ',
      '  yyyyy   yy   ',
      '   yyyyyyyy    ',
      '    yyyyyy     ',
    ],
    heart: [
      '  yyyy   yyyy  ',
      ' yyyyyy yyyyyy ',
      ' yyyyyyyyyyyyy ',
      ' yyyyyyyyyyyyy ',
      '  yyyyyyyyyyy  ',
      '   yyyyyyyyy   ',
      '    yyyyyyy    ',
      '     yyyyy     ',
      '      yyy      ',
      '       y       ',
    ],
    dots: [
      '               ',
      '               ',
      '               ',
      'yyy   yyy   yyy',
      'yyy   yyy   yyy',
      'yyy   yyy   yyy',
    ],
  }
  function sprite(which, x, y, u, p) {
    const inks = { y: p.gold, c: p.cyan, r: p.coral, n: p.night, m: p.mint }
    return sprites[which]
      .map((line, j) =>
        [...line.matchAll(/([a-z])\1*/g)]
          .map((v) => R(x + v.index * u, y + j * u, u * v[0].length, u, inks[v[1]]))
          .join(''),
      )
      .join('')
  }
  function artwork(src, x, y, w, h, id) {
    if (!/^data:image\/(png|jpeg|webp);base64,[a-zA-Z0-9+/=]+$/.test(src))
      throw Error('Add a local PNG, JPEG or WebP illustration.')
    return (
      '<clipPath id="' +
      id +
      '">' +
      R(x, y, w, h, 'white') +
      '</clipPath><g clip-path="url(#' +
      id +
      ')"><image x="' +
      x +
      '" y="' +
      y +
      '" width="' +
      w +
      '" height="' +
      h +
      '" preserveAspectRatio="xMidYMid slice" xlink:href="' +
      src +
      '"/></g>'
    )
  }
  function validate(e) {
    if (typeof e.number !== 'string' || !/^\d{3}$/.test(e.number))
      throw Error('Use a three-digit entry number.')
    if (!Array.isArray(e.signs) || e.signs.length !== 3) throw Error('Use exactly three observations.')
    const inputs = [e.hook, ...e.signs, e.condition, e.meaning, e.insight, e.context, e.artAlt]
    if (e.actions) {
      if (!Array.isArray(e.actions) || e.actions.length !== 2) throw Error('Provide both action slides.')
      for (const a of e.actions) {
        inputs.push(a.tag, a.title, a.first, a.second, a.quote, a.artAlt)
        if (width(a.tag.toUpperCase(), 31) + 3 * a.tag.length > 920)
          throw Error('Shorten the action label.')
      }
    }
    if (inputs.some((v) => typeof v !== 'string' || !v.trim()))
      throw Error('Complete all slide fields and the illustration description.')
    if (inputs.some((v) => /[\u0000-\u0009\u000B-\u001F]/.test(v)))
      throw Error('Remove control characters from the copy.')
    if (e.hook.includes('\n')) throw Error('Keep the hook on one line.')
    if (e.condition.split('\n').length > 2) throw Error('Use at most two lines for the condition.')
    if (e.signs.some((v) => v.includes('\n') || width(v, 44) > 880))
      throw Error('Keep each observation to one short line.')
  }
  function altTexts(e, s) {
    return [
      [e.artAlt, 'One possible experience.', /[.!?…]$/.test(e.hook) ? e.hook : e.hook + '.', ...e.signs].join(' '),
      [
        'One possible explanation.',
        e.condition.replace(/\s+/g, ' ') + '.',
        e.meaning,
        'Easy to miss.',
        e.insight,
        e.context,
      ].join(' '),
      ...(e.actions || []).map((a) =>
        [a.artAlt, a.tag + '.', a.title + '.', a.first, a.second, 'You could say “' + a.quote + '”'].join(' '),
      ),
      [
        s.artAlt,
        s.title + '.',
        s.advice,
        'You could say “' + s.starter + '”',
        s.limit,
        'Sources in the caption.',
      ].join(' '),
    ]
  }
  function deck(e, style, images, branded = true, reusableSupport = false) {
    validate(e)
    if (!style.support.advice.trim() || !style.support.starter.trim())
      throw Error('Complete the support message and conversation starter.')
    const p = style.colours,
      support = style.support,
      alt = altTexts(e, support)
    function header(shared) {
      let wordmark = ''
      if (branded && style.name === 'DSMdex') {
        // The full original stays intact. A small viewport shows its symbol beside the horizontal wordmark.
        wordmark =
          '<clipPath id="symbol">' +
          R(51, 23, 101, 97, 'white') +
          '</clipPath><g clip-path="url(#symbol)"><image x="29" y="16" width="144" height="144" xlink:href="' +
          images.logo +
          '"/></g>' +
          pixel('DSM', 158, 50, 141, 51, p.cream, { brand: true }) +
          pixel('dex', 302, 50, 132, 51, p.cyan, { brand: true })
      } else {
        wordmark = pixel(branded ? style.name : 'MENTAL HEALTH', 64, 54, 564, 43, p.cream)
      }
      return (
        wordmark +
        text(shared ? 'NEXT STEP' : 'ENTRY ' + e.number, 938, 89, 32, p.muted, 700, 'end', 3) +
        path('M964 0H1016V122H1006V112H995V102H985V112H974V122H964Z', p.red) +
        R(964, 0, 8, 112, p.coral)
      )
    }
    const count = alt.length
    function foot(idx) {
      const next = ['Swipe to understand', ...(e.actions ? ['What you can do', 'How to help others'] : []),
        'Where to get support', 'Sources in the caption'][idx - 1]
      return (
        R(64, 1217, 952, 3, p.line) +
        Array.from({ length: count }, (_, j) => R(64 + j * 43, 1280, 33, 11, j === idx - 1 ? p.cyan : p.line)).join('') +
        text('0' + idx + ' / 0' + count, 85 + 43 * count, 1297, 33, p.muted, 700) +
        text(next, idx === count ? 1016 : 945, 1298, 36, idx === count ? p.muted : p.cyan, 700, 'end') +
        (idx === count ? '' : sprite('arrow', 968, 1266, 5, p))
      )
    }
    function slide(idx, body) {
      const shared = idx === count && reusableSupport
      return (
        '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1080" height="1350" viewBox="0 0 1080 1350" role="img" aria-labelledby="title desc"><title id="title">' +
        escape(
          (branded ? style.name : 'Mental health guide') +
            (shared ? '' : ' ' + e.number) +
            ' · ' +
            idx +
            ' of ' + count,
        ) +
        '</title><desc id="desc">' +
        escape(alt[idx - 1]) +
        '</desc>' +
        R(0, 0, 1080, 1350, p.night) +
        header(shared) +
        body +
        foot(idx) +
        '</svg>'
      )
    }
    const motif = ['key', 'spark', 'moon', 'dots', 'heart', 'music', 'coffee'].includes(e.motif) ? e.motif : 'dots'
    const scene = (src, id) => artwork(src, 0, 145, 1080, 490, id)
    const tag = (s, y) => text(s.toUpperCase(), 64, y, 31, p.cyan, 700, 'start', 3)
    const hookHeight = Math.min(92, Math.floor((952 * 9) / run(e.hook).width) + 2)
    if (hookHeight < 59) throw Error('Shorten the opening phrase to fit one line.')
    const first =
      scene(images.art, 'scene') +
      tag('One possible experience', 706) +
      pixel(e.hook, 64, 748 + Math.floor((92 - hookHeight) / 2), 952, hookHeight, p.cream) +
      e.signs
        .map(
          (v, i) =>
            sprite([motif, 'loop', 'clock'][i], [64, 69, 72][i], [916, 1003, 1096][i], 4, p) +
            text(v, 149, 947 + i * 95, 44, p.paper),
        )
        .join('')
    const titles = e.condition
      .split('\n')
      .map((v) => v.trim())
      .filter(Boolean)
    const titleSize = Math.min(
      titles.length === 1 ? 94 : 78,
      Math.floor((952 * 9) / Math.max(...titles.map((v) => run(v).width))) + 2,
    )
    if (titleSize < 52) throw Error('Split the condition name over two shorter lines.')
    const titleTop = 226 + Math.floor((177 - (titles.length * titleSize + (titles.length - 1) * 19)) / 2)
    const second =
      R(64, 145, 952, 3, p.line) +
      tag('One possible explanation', 211) +
      titles
        .map((v, i) => pixel(v, 64, titleTop + i * (titleSize + 19), 952, titleSize, p.cream))
        .join('') +
      para(e.meaning, 64, 465, 952, 46, 58, 4, p.paper, 'the explanation') +
      block(64, 700, 952, 270, 12, p.mint) +
      sprite('bubble', 98, 781, 7, p) +
      sprite(motif, 126, 797, 7, p) +
      text('EASY TO MISS', 292, 754, 31, p.ink, 700, 'start', 2.5) +
      para(e.insight, 292, 805, 690, 41, 47, 4, p.night, 'the overlooked detail') +
      para(e.context, 64, 1044, 952, 43, 56, 3, p.paper, 'the clinical context')
    const actions = (e.actions || []).map((a, i) =>
      slide(i + 3,
        artwork(images['scene' + i], 0, 145, 1080, 397, 'scene' + i) +
        tag(a.tag, 599) +
        pixel(a.title, 64, 636, 952, 71, p.cream) +
        sprite(i ? 'heart' : 'coffee', 64, 748, 4, p) +
        para(a.first, 149, 784, 867, 43, 50, 2, p.paper, 'the first action') +
        sprite('arrow', 69, 888, 5, p) +
        para(a.second, 149, 916, 867, 43, 50, 2, p.paper, 'the second action') +
        block(64, 1011, 952, 148, 10, p.mint) +
        path('M120 1157H173V1166H161V1176H148V1186H132V1195H120Z', p.mint) +
        sprite('quote', 97, 1041, 6, p) +
        para(a.quote, 180, 1073, 806, 41, 50, 2, p.night, 'the example request'),
      ),
    )
    const last =
      scene(images.support, 'support') +
      pixel(support.title, 64, 687, 952, 72, p.cream) +
      para(support.advice, 64, 840, 952, 45, 55, 3, p.paper, 'the support message') +
      block(64, 993, 952, 144, 10, p.mint) +
      path('M120 1135H173V1146H161V1158H148V1170H134V1182H120Z', p.mint) +
      sprite('quote', 97, 1023, 6, p) +
      para(support.starter, 180, 1056, 806, 42, 50, 2, p.night, 'the conversation starter') +
      text(support.limit, 1016, 1190, 34, p.muted, 400, 'end')
    return [slide(1, first), slide(2, second), ...actions, slide(count, last)]
  }
  const api = { deck, altTexts, width, lines }
  root.DexLayout = api
  if (typeof module !== 'undefined') module.exports = api
})(globalThis)
