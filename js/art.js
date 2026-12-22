// The illustration set, in the style of Fluent colour icons: simple rounded shapes on a 400 × 400 grid,
// each with its own gradient and a soft shadow on the layer below. Every object keeps its real-life
// colours (PALETTE) in every theme; a, b, c and d are the four colours a drawing uses.

const flip = (s) => `<g transform="matrix(-1 0 0 1 400 0)">${s}</g>`;
const both = (s) => s + flip(s);
const spin = (n, s, from = 0) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${from + (360 / n) * i} 200 200)">${s}</g>`).join('');
// The shadow is a blurred copy underneath, so the shape itself stays vector-sharp at any size.
const cast = (shape) => `<g filter="url(#sh)" opacity=".26">${shape('var(--sh)')}</g>`;
const layer = (big, shape, f) => (big ? cast(shape) : '') + shape(f);
const dot = (x, y, r, f) => layer(r >= 28, (c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`, f);
const bar = (x, y, w, h, f, r = 0) => layer(w * h >= 5000, (c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w / 2, h / 2, Math.max(r, 6))}" fill="${c}"/>`, f);
const path = (d, f) => layer(true, (c) => `<path d="${d}" fill="${c}" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>`, f);
// Straight strokes have no height, so they take a gradient that spans the whole drawing instead.
const line = (d, s, w, cap = 'round') => `<path d="${d}" fill="none" stroke="${s.replace('#g', '#s')}" stroke-width="${w}" stroke-linecap="${cap}" stroke-linejoin="round"/>`;
const tilt = (deg, s) => `<g transform="rotate(${deg} 200 200)">${s}</g>`;
const flame = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${path('M0 -70C34 -30 42 -8 42 12A42 42 0 0 1 -42 12C-42 -8 -34 -30 0 -70Z', 'url(#gf)')}${path('M0 -22C16 -2 20 8 20 18A20 20 0 0 1 -20 18C-20 8 -16 -2 0 -22Z', 'url(#gy)')}</g>`;
const star = (x, y, r, f) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const q = (Math.PI / 5) * i - Math.PI / 2;
    const s = i % 2 ? r * 0.45 : r;
    return `${(x + Math.cos(q) * s).toFixed(1)},${(y + Math.sin(q) * s).toFixed(1)}`;
  });
  return `<polygon points="${pts.join(' ')}" fill="${f}"/>`;
};

const DRAW = {
  // ---- work
  rocket: ({ a, b, c, d }) => tilt(35, both(path('M136 196L72 268V326L140 292Z', b)) + path('M164 312H236L200 392Z', a) + path('M200 22C274 84 286 190 262 300H138C114 190 126 84 200 22Z', c)
    + path('M200 22C231 48 251 82 262 118H138C149 82 169 48 200 22Z', a) + dot(200, 184, 36, d) + dot(200, 184, 20, b) + bar(140, 288, 120, 28, d)),
  window: ({ a, b, c, d }) => bar(30, 66, 340, 268, d, 24) + path('M30 122H370V310A24 24 0 0 1 346 334H54A24 24 0 0 1 30 310Z', c) + dot(66, 94, 11, a) + dot(100, 94, 11, b) + dot(134, 94, 11, c)
    + line('M128 178L78 228L128 278M272 178L322 228L272 278', d, 24) + line('M222 164L178 292', a, 24),
  terminal: ({ a, b, c, d }) => bar(30, 60, 340, 280, d, 28) + line('M82 130L142 186L82 242', a, 28) + bar(170, 226, 130, 28, c, 14) + bar(82, 284, 90, 16, b, 8),
  cloud: ({ a, b, c, d }) => dot(286, 128, 62, a) + path('M116 304A76 76 0 0 1 116 152A96 96 0 0 1 298 176A64 64 0 0 1 300 304Z', c) + bar(120, 336, 22, 40, b, 11) + bar(192, 336, 22, 40, d, 11) + bar(264, 336, 22, 40, b, 11),
  robot: ({ a, b, c, d }) => line('M200 92V44', d, 14) + dot(200, 40, 22, a) + bar(28, 166, 40, 92, b, 20) + bar(332, 166, 40, 92, b, 20) + bar(60, 92, 280, 220, c, 60)
    + bar(92, 140, 216, 100, d, 50) + dot(148, 190, 22, a) + dot(252, 190, 22, a) + bar(150, 266, 100, 16, b, 8) + path('M116 336H284V372H116Z', d),
  bulb: ({ a, b, c, d }) => spin(5, bar(191, 2, 18, 42, b, 9), -72) + path('M200 62A110 110 0 0 0 134 260C148 272 152 284 152 298H248C248 284 252 272 266 260A110 110 0 0 0 200 62Z', a)
    + line('M168 180L200 212L232 180M200 212V296', c, 14) + bar(150, 308, 100, 24, d, 12) + bar(164, 342, 72, 24, d, 12),
  gear: ({ a, b, c, d }) => spin(8, bar(172, 28, 56, 90, a, 10)) + dot(200, 200, 124, a) + dot(200, 200, 76, c) + dot(200, 200, 40, d) + path('M200 124A76 76 0 0 1 200 276Z', b) + dot(200, 200, 34, d),
  tools: ({ a, b, c, d }) => tilt(-42, bar(180, 130, 40, 244, b, 14) + path('M108 40H262A50 50 0 0 1 312 90V96H270V140H108Z', d)) + tilt(42, bar(180, 150, 40, 224, c, 20) + path('M140 30V92A60 60 0 0 0 260 92V30L224 52V92H176V52Z', a)),
  book: ({ a, b, c, d }) => path('M200 104C150 70 90 66 30 80V318C90 304 150 308 200 342C250 308 310 304 370 318V80C310 66 250 70 200 104Z', d) + path('M200 90C156 60 104 54 50 64V296C104 288 156 292 200 322Z', c)
    + path('M200 90C244 60 296 54 350 64V296C296 288 244 292 200 322Z', a) + line('M86 118Q126 118 162 136M86 164Q126 164 162 182M86 210Q126 210 162 228', b, 14) + path('M274 58H322V160L298 138L274 160Z', d),
  laptop: ({ a, b, c, d }) => bar(66, 76, 268, 188, d, 20) + bar(86, 96, 228, 148, a) + path('M86 244L166 160L222 214L262 176L314 228V244Z', b) + dot(252, 134, 20, c) + path('M20 276H380V292A32 32 0 0 1 348 324H52A32 32 0 0 1 20 292Z', c) + bar(160, 276, 80, 14, d, 7),
  puzzle: ({ a, b, c, d }) => bar(48, 48, 150, 150, a) + bar(202, 48, 150, 150, c) + bar(48, 202, 150, 150, c) + bar(202, 202, 150, 150, b) + dot(204, 122, 32, a) + dot(122, 204, 32, c) + dot(278, 198, 32, d) + dot(198, 278, 32, d),
  chart: ({ a, b, c, d }) => bar(52, 232, 64, 108, b) + bar(136, 176, 64, 164, c) + bar(220, 120, 64, 220, b) + bar(304, 60, 64, 280, a) + bar(30, 340, 350, 20, d, 10) + line('M60 168L152 104L232 60', d, 16) + dot(60, 168, 17, d) + dot(152, 104, 17, d) + dot(232, 60, 17, d),
  package: ({ a, b, c, d }) => path('M200 32L356 112L200 192L44 112Z', c) + path('M44 112L200 192V372L44 288Z', a) + path('M356 112L200 192V372L356 288Z', d) + path('M122 72L278 152V210L244 192V169L88 90Z', b),
  shield: ({ a, b, c, d }) => path('M200 28L346 78V196C346 286 280 344 200 376C120 344 54 286 54 196V78Z', c) + path('M200 28L346 78V196C346 286 280 344 200 376Z', b) + line('M132 200L182 250L274 152', d, 34) + dot(200, 74, 14, a),
  briefcase: ({ a, b, c, d }) => line('M140 112V80A22 22 0 0 1 162 58H238A22 22 0 0 1 260 80V112', d, 24, 'butt') + bar(36, 108, 328, 236, a, 28) + path('M36 136A28 28 0 0 1 64 108H336A28 28 0 0 1 364 136V186A164 60 0 0 1 36 186Z', b) + bar(176, 212, 48, 58, c, 10),
  microphone: ({ a, b, c, d }) => bar(136, 22, 128, 220, a, 64) + path('M136 122H264V86A64 64 0 0 0 136 86Z', c) + bar(136, 116, 128, 14, d) + line('M88 176V186A112 112 0 0 0 312 186V176', d, 24) + bar(188, 296, 24, 60, d) + bar(122, 346, 156, 28, b, 14),
  megaphone: ({ a, b, c, d }) => `<g transform="translate(4 26) scale(.88)">${tilt(-14, path('M96 262L128 374H188L160 262Z', d) + path('M270 66V322L150 268H88A74 74 0 0 1 88 120H150Z', c) + path('M150 120V268H88A74 74 0 0 1 88 120Z', a) + path('M270 48A146 146 0 0 1 270 340Z', b) + path('M270 142A52 52 0 0 1 270 246Z', d))}</g>`,
  camera: ({ a, b, c, d }) => path('M134 96L160 54H240L266 96Z', d) + bar(30, 92, 340, 244, c, 36) + path('M30 170H370V230H30Z', b) + dot(200, 212, 92, d) + dot(200, 212, 64, a) + path('M200 148A64 64 0 0 1 200 276Z', d) + dot(200, 212, 26, c) + bar(302, 118, 40, 24, a, 12),
  coffee: ({ a, b, c, d }) => line('M142 96Q118 70 142 44M200 96Q176 70 200 44M258 96Q234 70 258 44', b, 16) + line('M292 172H316A44 44 0 0 1 316 260H280', c, 26) + path('M76 130H308V220A116 116 0 0 1 76 220Z', c) + path('M76 130H308V178H76Z', a) + bar(56, 344, 272, 24, d, 12),
  // ---- wins and people
  trophy: ({ a, b, c, d }) => both(line('M112 88H58V112A70 70 0 0 0 128 182', b, 24)) + path('M100 44H300V150A100 100 0 0 1 100 150Z', a) + path('M200 44H300V150A100 100 0 0 1 200 250Z', c) + bar(184, 244, 32, 62, b) + path('M124 356A76 60 0 0 1 276 356Z', d) + star(200, 134, 46, d),
  medal: ({ a, b, c, d }) => path('M92 20H172L224 176L152 200Z', b) + path('M308 20H228L176 176L248 200Z', d) + dot(200, 268, 108, a) + dot(200, 268, 78, c) + star(200, 266, 58, d),
  star: ({ a, b, c, d }) => spin(5, path('M200 200L200 24L252 128Z', a) + path('M200 200L252 128L367 146Z', c)) + dot(200, 200, 34, d) + spin(5, dot(200, 366, 12, b)),
  cap: ({ a, b, c, d }) => path('M96 176H304V268A104 60 0 0 1 96 268Z', b) + path('M200 72L384 160L200 248L16 160Z', c) + path('M200 72L384 160L200 248Z', a) + line('M200 160L330 190V288', d, 14) + path('M306 288A24 24 0 0 1 354 288V336H306Z', d),
  heart: ({ a, b, c, d }) => path('M200 352L62 214A84 84 0 0 1 200 118Z', a) + path('M200 352L338 214A84 84 0 0 0 200 118Z', c) + dot(128, 176, 22, c) + star(332, 74, 34, b) + dot(66, 74, 16, d),
  handshake: ({ a, b, c, d }) => tilt(-28, bar(-10, 158, 214, 84, a, 42) + bar(-10, 158, 70, 84, d)) + tilt(28, bar(196, 158, 214, 84, c, 42) + bar(340, 158, 70, 84, b)) + tilt(-28, bar(150, 170, 88, 24, a, 12) + bar(150, 204, 78, 24, a, 12)) + dot(200, 64, 14, d) + dot(156, 78, 9, d) + dot(244, 78, 9, d),
  gift: ({ a, b, c, d }) => both(path('M200 124H124A44 44 0 1 1 200 78Z', b)) + bar(56, 172, 288, 188, c) + bar(36, 116, 328, 70, a) + bar(172, 116, 56, 244, d),
  cake: ({ a, b, c, d }) => bar(188, 98, 24, 72, c) + flame(200, 72, 0.62) + bar(112, 168, 176, 88, b) + path('M112 168H288V196A22 22 0 0 1 244 196A22 22 0 0 1 200 196A22 22 0 0 1 156 196A22 22 0 0 1 112 196Z', c)
    + bar(62, 252, 276, 100, a) + path('M62 252H338V284A23 23 0 0 1 292 284A23 23 0 0 1 246 284A23 23 0 0 1 200 284A23 23 0 0 1 154 284A23 23 0 0 1 108 284A23 23 0 0 1 62 284Z', c) + bar(30, 350, 340, 22, d, 11),
  balloons: ({ a, b, c, d }) => line('M126 210L200 380L282 190M200 260V380', d, 7) + dot(116, 128, 84, b) + dot(286, 112, 80, c) + dot(200, 172, 92, a) + path('M186 258H214L224 284H176Z', a) + path('M144 172A62 62 0 0 1 200 112', 'none') + dot(166, 138, 16, c),
  flower: ({ a, b, c, d }) => line('M200 220V384', d, 18) + path('M200 356A92 92 0 0 1 292 264V272A84 84 0 0 1 200 356Z', b) + path('M200 326A84 84 0 0 0 116 242V250A76 76 0 0 0 200 326Z', b) + `<g transform="translate(0 -56)">${spin(6, dot(200, 118, 50, a)) + dot(200, 200, 46, c) + dot(200, 200, 18, d)}</g>`,
  // ---- outdoors and music
  mountain: ({ a, b, c, d }) => dot(284, 108, 58, a) + path('M20 344L160 96L300 344Z', c) + path('M160 96L206 178L180 200L158 176L132 204L112 182Z', d) + path('M160 344L276 184L380 344Z', b) + bar(14, 340, 372, 22, b, 11),
  tent: ({ a, b, c, d }) => dot(316, 84, 40, c) + path('M200 80L372 336H28Z', a) + path('M200 80L200 336H28Z', b) + path('M200 176L262 336H138Z', d) + line('M200 80L182 52M200 80L218 52', d, 14) + bar(14, 334, 372, 20, d, 10),
  compass: ({ a, b, c, d }) => dot(200, 200, 176, d) + dot(200, 200, 140, c) + spin(4, bar(193, 74, 14, 30, b, 7)) + tilt(40, path('M200 92L236 200H164Z', a) + path('M200 308L236 200H164Z', b)) + dot(200, 200, 16, d),
  plane: ({ a, b, c, d }) => tilt(45, path('M200 18A30 30 0 0 1 230 48V332L200 360L170 332V48A30 30 0 0 1 200 18Z', c) + both(path('M172 130L24 232V272L172 226Z', a) + path('M172 296L108 340V368L172 350Z', b)) + bar(186, 60, 28, 22, d, 11)),
  guitar: ({ a, b, c, d }) => tilt(40, bar(184, 16, 32, 190, d) + bar(168, 6, 64, 54, b, 10) + dot(200, 214, 70, a) + dot(200, 304, 92, a) + dot(200, 238, 30, d) + bar(152, 322, 96, 20, c, 8) + line('M192 60V322M208 60V322', c, 4)),
  sun: ({ a, b, c }) => spin(12, path('M178 74L200 14L222 74Z', b)) + dot(200, 200, 112, a) + path('M200 88A112 112 0 0 1 200 312Z', c),
  // ---- festivals
  diya: ({ a, b, c, d }) => flame(200, 146, 1.6) + path('M32 218H368A168 132 0 0 1 32 218Z', b) + path('M32 218H368A168 40 0 0 1 32 218Z', d) + bar(132, 340, 136, 26, d, 13) + dot(120, 288, 13, c) + dot(200, 304, 13, c) + dot(280, 288, 13, c),
  fireworks: ({ a, b, c, d }) => spin(12, bar(192, 26, 16, 92, a, 8) + dot(200, 146, 10, c)) + spin(12, dot(200, 54, 11, b), 15) + dot(200, 200, 22, d) + star(66, 332, 32, c) + star(346, 330, 24, b),
  eid: ({ a, b, c, d }) => path('M214 40A150 150 0 1 0 344 262A122 122 0 1 1 214 40Z', c) + line('M276 30V86', d, 8) + path('M238 112A38 38 0 0 1 314 112Z', d) + path('M238 118H314L330 172L314 226H238L222 172Z', a) + bar(258, 134, 36, 76, c, 18) + path('M238 232H314L298 256H254Z', d) + star(120, 104, 26, b),
  tree: ({ a, b, c, d }) => bar(174, 316, 52, 58, d) + path('M200 182L340 326H60Z', b) + path('M200 116L314 240H86Z', c) + path('M200 58L282 156H118Z', b) + star(200, 50, 36, a) + dot(152, 210, 13, a) + dot(238, 200, 13, d) + dot(130, 296, 14, a) + dot(204, 282, 14, d) + dot(276, 298, 14, a),
  kite: ({ a, b, c, d }) => tilt(18, path('M200 24L330 164H70Z', a) + path('M200 24V164H70Z', c) + path('M70 164H200V320Z', b) + path('M330 164H200V320Z', d) + line('M200 320C240 350 170 360 206 396', d, 8) + path('M176 340L236 372V336L176 376Z', a)),
  flag: ({ a, b, c, d }) => bar(44, 24, 18, 356, d, 9) + bar(62, 48, 306, 76, a) + bar(62, 124, 306, 76, c) + bar(62, 200, 306, 76, b)
    + `<g transform="translate(215 162) scale(.17) translate(-200 -200)">${`<circle cx="200" cy="200" r="176" fill="none" stroke="${d}" stroke-width="28"/>` + spin(24, bar(195, 32, 10, 168, d)) + dot(200, 200, 34, d)}</g>`,
  chhath: ({ a, b, c, d }) => path('M60 236A140 140 0 0 1 340 236Z', a) + `<g transform="translate(0 36)">${[-75, -45, -15, 15, 45, 75].map((r) => tilt(r, bar(190, 2, 20, 42, a, 10))).join('')}</g>` + bar(10, 236, 380, 34, d) + bar(10, 270, 380, 34, b) + bar(10, 304, 380, 34, d) + bar(10, 338, 380, 34, b)
    + bar(140, 253, 120, 14, c, 7) + bar(110, 287, 180, 14, c, 7) + bar(156, 321, 88, 14, c, 7),
  lotus: ({ a, b, c, d }) => both(path('M200 306C96 306 34 244 20 176C100 168 172 214 200 306Z', b) + path('M200 306C116 274 78 196 90 112C164 142 204 214 200 306Z', a)) + path('M200 306C140 236 140 136 200 60C260 136 260 236 200 306Z', c) + path('M66 322H334A134 44 0 0 1 66 322Z', d),
  trishul: ({ a, b, c, d }) => bar(187, 150, 26, 236, d, 13) + path('M200 14L232 84L212 176H188L168 84Z', a) + both(path('M176 216C96 212 70 146 84 62L126 124C120 160 140 180 176 182Z', a)) + bar(140, 196, 120, 26, c, 13) + path('M130 252H270L214 292L270 332H130L186 292Z', b),
  holi: ({ a, b, c, d }) => dot(128, 128, 98, a) + dot(276, 142, 86, b) + dot(150, 280, 86, c) + dot(282, 284, 74, d) + dot(206, 206, 40, c) + dot(36, 226, 18, b) + dot(374, 214, 16, a) + dot(212, 24, 14, d) + dot(222, 378, 16, a) + dot(48, 364, 12, d),
  bow: ({ a, b, c, d }) => line('M120 34C330 90 330 310 120 366', a, 28) + line('M120 34V366', c, 7) + line('M24 200H350', d, 16) + path('M390 200L322 160V240Z', b) + path('M10 200L46 160H86L62 200L86 240H46Z', b),
  krishna: ({ a, b, c, d }) => tilt(-24, line('M190 300C150 220 160 120 214 60', d, 10) + path('M224 20C312 70 320 180 238 250C160 200 152 80 224 20Z', b) + path('M228 72C278 104 282 168 236 212C190 180 186 108 228 72Z', a) + dot(234, 142, 34, d) + dot(234, 150, 18, c)) + tilt(-16, bar(34, 296, 332, 36, c, 18) + bar(58, 296, 20, 36, a) + [130, 176, 222, 268, 314].map((x) => dot(x, 314, 9, d)).join('')),
  matki: ({ a, b, c, d }) => path('M118 124A82 48 0 0 1 282 124Z', c) + bar(104, 116, 192, 32, d, 16) + path('M124 148H276C360 188 372 330 252 372H148C28 330 40 188 124 148Z', a) + path('M52 244H348C352 262 351 280 345 296H55C49 280 48 262 52 244Z', b) + [100, 150, 200, 250, 300].map((x) => dot(x, 270, 13, c)).join(''),
  modak: ({ a, b, c, d }) => path('M200 36C224 104 334 148 334 246A134 92 0 0 1 66 246C66 148 176 104 200 36Z', c) + line('M200 72C186 150 184 230 194 320M182 110C130 160 110 220 122 296M218 110C270 160 290 220 278 296', a, 11) + path('M30 316H370A170 60 0 0 1 30 316Z', d) + bar(30, 304, 340, 20, b, 10),
  kalash: ({ a, b, c, d }) => both(path('M200 150C140 150 84 120 62 62C126 60 184 92 200 150Z', b)) + path('M200 150C156 108 156 56 200 14C244 56 244 108 200 150Z', b) + dot(200, 142, 52, d) + bar(108, 168, 184, 30, c, 15) + path('M132 198H268C348 232 344 336 252 368H148C56 336 52 232 132 198Z', a) + path('M74 256H326C330 274 329 292 324 308H76C71 292 70 274 74 256Z', c) + [110, 155, 200, 245, 290].map((x) => dot(x, 282, 12, b)).join(''),
  rakhi: ({ a, b, c, d }) => line('M20 232Q90 176 140 200M380 168Q310 224 260 200', b, 14) + spin(12, dot(200, 104, 26, a)) + dot(200, 200, 88, b) + spin(8, dot(200, 144, 13, c)) + dot(200, 200, 40, c) + dot(200, 200, 20, d),
  bonfire: ({ a, b, c, d }) => flame(200, 196, 2.5) + flame(98, 252, 1.05) + flame(302, 252, 1.05) + tilt(14, bar(50, 300, 300, 40, d, 20)) + tilt(-14, bar(50, 300, 300, 40, d, 20)),
  wheat: ({ a, b, c, d }) => [-32, 32, 0].map((r) => `<g transform="rotate(${r} 200 380)">${line('M200 380V110', d, 10) + [0, 1, 2, 3].map((i) => both(path(`M196 ${168 + i * 46}C150 ${160 + i * 46} 140 ${130 + i * 46} 146 ${106 + i * 46}C182 ${112 + i * 46} 198 ${134 + i * 46} 196 ${168 + i * 46}Z`, r ? b : i % 2 ? c : a))).join('') + path('M200 118C176 88 178 56 200 28C222 56 224 88 200 118Z', r ? b : a)}</g>`).join('') + bar(134, 316, 132, 34, d, 17),
  dhol: ({ a, b, c, d }) => tilt(-16, path('M96 96H304C344 160 344 240 304 304H96C56 240 56 160 96 96Z', a) + line('M96 96L148 304L200 96L252 304L304 96', c, 10) + `<ellipse cx="88" cy="200" rx="40" ry="106" fill="${d}"/><ellipse cx="82" cy="200" rx="26" ry="82" fill="${c}"/><ellipse cx="314" cy="200" rx="36" ry="106" fill="${b}"/>`) + tilt(32, bar(150, 20, 20, 160, d, 10)),
  egg: ({ a, b, c, d }) => path('M200 40C284 40 336 164 336 236A136 124 0 0 1 64 236C64 164 116 40 200 40Z', c) + path('M76 176L118 212L160 176L200 212L240 176L282 212L324 176C332 198 336 220 336 236L334 262H66L64 236C64 220 68 198 76 176Z', a) + path('M66 262H334C324 322 268 360 200 360S76 322 66 262Z', b) + [120, 173, 227, 280].map((x) => dot(x, 292, 13, d)).join('') + dot(200, 110, 20, d),
  wheel: ({ a, b, c, d }) => dot(200, 200, 180, d) + dot(200, 200, 148, c) + spin(8, bar(190, 52, 20, 150, a)) + spin(8, dot(200, 32, 18, b)) + dot(200, 200, 52, d) + dot(200, 200, 26, a),
  gurdwara: ({ a, b, c, d }) => bar(194, 20, 12, 60, d) + dot(200, 34, 15, a) + path('M200 66C300 116 306 196 268 226H132C94 196 100 116 200 66Z', a) + both(path('M72 150C112 174 114 208 100 224H44C30 208 32 174 72 150Z', a) + bar(42, 224, 60, 132, c)) + bar(112, 224, 176, 132, c) + path('M160 356V304A40 40 0 0 1 240 304V356Z', d) + bar(16, 352, 368, 22, b, 11),
  gudi: ({ a, b, c, d }) => bar(190, 90, 20, 296, d, 10) + path('M140 52H260C276 84 256 118 236 128H164C144 118 124 84 140 52Z', c) + path('M118 128H282L318 296L272 268L236 304L200 268L164 304L128 268L82 296Z', a) + path('M112 160H288L296 196H104Z', b) + both(path('M200 214C160 214 136 236 130 262C164 266 192 248 200 214Z', c)),
  rangoli: ({ a, b, c, d }) => spin(8, path('M200 200C150 130 160 66 200 16C240 66 250 130 200 200Z', a)) + spin(8, path('M200 200C172 154 178 110 200 78C222 110 228 154 200 200Z', c)) + spin(8, dot(200, 48, 17, b), 22.5) + dot(200, 200, 46, d) + spin(8, dot(200, 176, 7, a)),
  chariot: ({ a, b, c, d }) => bar(194, 4, 12, 50, d) + path('M206 6L262 24L206 42Z', b) + path('M200 44C286 92 292 146 286 176H114C108 146 114 92 200 44Z', a) + bar(94, 172, 212, 28, d, 6) + bar(118, 200, 164, 88, c) + path('M172 288V244A28 28 0 0 1 228 244V288Z', d) + bar(70, 280, 260, 30, b, 6) + [120, 280].map((x) => dot(x, 336, 46, d) + dot(x, 336, 30, a) + dot(x, 336, 12, d)).join(''),
  glasses: ({ a, b, c, d }) => dot(108, 208, 84, c) + dot(292, 208, 84, c) + path('M108 124A84 84 0 0 1 108 292Z', b) + path('M292 124A84 84 0 0 1 292 292Z', a) + `<circle cx="108" cy="208" r="84" fill="none" stroke="${d}" stroke-width="18"/><circle cx="292" cy="208" r="84" fill="none" stroke="${d}" stroke-width="18"/>` + line('M184 186Q200 168 216 186', d, 18) + line('M26 190L6 150M374 190L394 150', d, 16),
  yoga: ({ a, b, c, d }) => dot(200, 178, 150, b) + dot(200, 92, 42, d) + path('M150 146H250L238 270H162Z', c) + line('M160 164L88 238L118 292M240 164L312 238L282 292', c, 28) + path('M44 316C60 272 130 250 200 286C270 250 340 272 356 316A40 40 0 0 1 316 350H84A40 40 0 0 1 44 316Z', a) + bar(20, 350, 360, 20, d, 10),
  gada: ({ a, b, c, d }) => tilt(36, bar(184, 170, 32, 200, d, 12) + dot(200, 372, 24, a) + dot(200, 128, 96, a) + path('M200 32A96 96 0 0 1 200 224Z', c) + bar(104, 116, 192, 24, d) + bar(156, 214, 88, 28, b, 14) + path('M176 36L200 2L224 36Z', d)),
  coins: ({ a, b, c, d }) => [0, 1, 2, 3].map((i) => bar(40, 318 - i * 38, 170, 32, i % 2 ? c : a, 16)).join('') + [0, 1].map((i) => bar(222, 318 - i * 38, 150, 32, i % 2 ? a : b, 16)).join('') + dot(258, 134, 96, a) + dot(258, 134, 70, c) + line('M228 104H290M228 132H290M228 104H244A28 28 0 0 1 244 160H230L272 188', d, 13) + bar(20, 354, 360, 18, d, 9),
  pongal: ({ a, b, c, d }) => both(line('M66 366L30 60', b, 16) + path('M32 70C14 48 8 26 10 6C32 20 44 40 44 66Z', b)) + path('M126 116A30 30 0 0 1 158 78A44 44 0 0 1 242 78A30 30 0 0 1 274 116Z', c) + bar(104, 112, 192, 30, d, 15) + path('M128 142H272C350 178 346 312 252 346H148C54 312 50 178 128 142Z', a) + path('M66 226H334C336 244 334 260 329 274H71C66 260 64 244 66 226Z', c) + [110, 155, 200, 245, 290].map((x) => dot(x, 250, 11, d)).join('') + bar(90, 346, 220, 24, d, 12),
  thali: ({ a, b, c, d }) => dot(200, 216, 168, d) + dot(200, 216, 140, a) + flame(200, 150, 0.8) + path('M146 184H254A54 44 0 0 1 146 184Z', d) + dot(128, 260, 32, c) + dot(272, 260, 32, b) + dot(200, 298, 30, c) + dot(200, 298, 12, d),
};

export const ART_GROUPS = [
  { label: 'Work', items: ['rocket', 'window', 'terminal', 'laptop', 'cloud', 'robot', 'bulb', 'gear', 'tools', 'puzzle', 'package', 'shield', 'chart', 'book', 'briefcase', 'microphone', 'megaphone', 'camera', 'coffee'] },
  { label: 'Wins and people', items: ['trophy', 'medal', 'star', 'cap', 'heart', 'handshake', 'gift', 'cake', 'balloons', 'flower'] },
  { label: 'Outdoors and music', items: ['mountain', 'tent', 'compass', 'plane', 'sun', 'guitar'] },
  {
    label: 'Festivals',
    items: [
      'diya', 'fireworks', 'rangoli', 'holi', 'rakhi', 'thali', 'coins', 'chhath', 'lotus', 'trishul', 'modak', 'kalash', 'krishna', 'matki', 'bow', 'gada', 'chariot',
      'bonfire', 'kite', 'wheat', 'dhol', 'pongal', 'gudi', 'eid', 'gurdwara', 'tree', 'egg', 'wheel', 'yoga', 'flag', 'glasses',
    ],
  },
];

export const ART_NAMES = {
  rocket: 'Rocket', window: 'Code window', terminal: 'Terminal', laptop: 'Laptop', cloud: 'Cloud', robot: 'Robot', bulb: 'Light bulb', gear: 'Gear', tools: 'Tools', puzzle: 'Puzzle',
  package: 'Package', shield: 'Shield', chart: 'Chart', book: 'Book', briefcase: 'Briefcase', microphone: 'Microphone', megaphone: 'Megaphone', camera: 'Camera', coffee: 'Coffee',
  trophy: 'Trophy', medal: 'Medal', star: 'Star', cap: 'Graduation cap', heart: 'Heart', handshake: 'Handshake', gift: 'Gift', cake: 'Cake', balloons: 'Balloons', flower: 'Flower',
  mountain: 'Mountain', tent: 'Tent', compass: 'Compass', plane: 'Plane', sun: 'Sun', guitar: 'Guitar',
  diya: 'Diya', fireworks: 'Fireworks', rangoli: 'Rangoli', holi: 'Holi colours', rakhi: 'Rakhi', thali: 'Puja thali', coins: 'Gold coins', chhath: 'Sun over water', lotus: 'Lotus', trishul: 'Trishul and damru',
  modak: 'Modak', kalash: 'Kalash', krishna: 'Flute and peacock feather', matki: 'Matki', bow: 'Bow and arrow', gada: 'Gada', chariot: 'Rath', bonfire: 'Bonfire', kite: 'Kite', wheat: 'Harvest', dhol: 'Dhol',
  pongal: 'Pongal pot', gudi: 'Gudi', eid: 'Crescent and lantern', gurdwara: 'Gurdwara', tree: 'Christmas tree', egg: 'Easter egg', wheel: 'Dharma wheel', yoga: 'Yoga', flag: 'Indian flag', glasses: 'Gandhi’s glasses',
};

// The colours of each object: a, b, c, d.
const PALETTE = {
  rocket: ['#E0403A', '#2B7FE0', '#FFFFFF', '#24405F'],
  window: ['#2B7FE0', '#16A394', '#FFFFFF', '#2F445E'],
  terminal: ['#45C46B', '#8C9DB2', '#FFFFFF', '#2C3B50'],
  laptop: ['#56B6F7', '#2FA35A', '#E3E9F0', '#4B5D75'],
  cloud: ['#FFB62E', '#2F8FEA', '#FFFFFF', '#2F8FEA'],
  robot: ['#27C2D6', '#3E8BE0', '#F2F6FA', '#24405F'],
  bulb: ['#FFC02E', '#FFA51F', '#FFF4D2', '#5B6B80'],
  gear: ['#8092A8', '#5FB6F2', '#F2F6FA', '#33475F'],
  tools: ['#8C9DB2', '#C98A4B', '#D8453E', '#4B5D75'],
  puzzle: ['#2F8FEA', '#35A85C', '#FFC02E', '#35A85C'],
  package: ['#D79C5E', '#F6E7C8', '#EBC08A', '#B27843'],
  shield: ['#FFFFFF', '#1D9653', '#47BE76', '#FFFFFF'],
  chart: ['#1E6FD0', '#6BBCF5', '#25AFA0', '#4B5D75'],
  book: ['#FAF0DC', '#A9B6C6', '#FFFFFF', '#1E6FC4'],
  briefcase: ['#B4703F', '#8C5230', '#FFC94A', '#5F3922'],
  microphone: ['#3C82DB', '#33475F', '#D3DCE6', '#33475F'],
  megaphone: ['#E0403A', '#E0403A', '#FFFFFF', '#4B5D75'],
  camera: ['#4FB0F5', '#3E4F66', '#EEF2F6', '#26374D'],
  coffee: ['#8A5433', '#A9B6C6', '#FFFFFF', '#B77E4B'],
  trophy: ['#F0A51C', '#DB9012', '#FFCC48', '#744E2B'],
  medal: ['#F0A51C', '#2F8FEA', '#FFE08C', '#1B5DB5'],
  star: ['#F0A01A', '#FFC648', '#FFD75E', '#DD8A0C'],
  cap: ['#2C4D7A', '#213C61', '#42689F', '#F0A51C'],
  heart: ['#D42F3C', '#FFC02E', '#EF535E', '#F28A92'],
  handshake: ['#C68557', '#2F8FEA', '#E6B58C', '#24466F'],
  gift: ['#C92F38', '#F0A51C', '#E4474C', '#FFC93E'],
  cake: ['#98593A', '#F48FA6', '#FFF3DE', '#8C9DB2'],
  balloons: ['#E0403A', '#2F8FEA', '#FFC93E', '#5B6B80'],
  flower: ['#EE6A90', '#3FAE62', '#FFC93E', '#2A8748'],
  mountain: ['#FFB62E', '#5B7FA6', '#7F9FC2', '#FFFFFF'],
  tent: ['#F28A2E', '#D2681C', '#FFD75E', '#63402A'],
  compass: ['#E0403A', '#8C9DB2', '#FFF8E8', '#BC8730'],
  plane: ['#2B7FE0', '#1D5AA8', '#F2F6FA', '#33475F'],
  sun: ['#FFB62E', '#FF9C22', '#FFD75E', '#DD8A0C'],
  guitar: ['#D88B40', '#85502E', '#FFF3DE', '#5F3922'],
  diya: ['#FF8F24', '#C4602F', '#FFD75E', '#8C3F1E'],
  fireworks: ['#E0403A', '#2F8FEA', '#FFC02E', '#35A85C'],
  rangoli: ['#E4487C', '#35A85C', '#FFC93E', '#1E7FD6'],
  holi: ['#EA4F88', '#2F9BEF', '#FFCB33', '#38B25C'],
  rakhi: ['#F0A51C', '#CF3440', '#FFE08C', '#1D9653'],
  thali: ['#F0BB48', '#CF3440', '#FAF4E8', '#C28C2C'],
  coins: ['#F0A51C', '#DE9614', '#FFD04E', '#875A14'],
  chhath: ['#FF8F24', '#41A8F2', '#FFFFFF', '#1B6CB3'],
  lotus: ['#F48FB0', '#E35F8E', '#FFDCE6', '#2A8748'],
  trishul: ['#F0A51C', '#C0392F', '#FFE08C', '#B27A1E'],
  modak: ['#D5A05A', '#F0BB48', '#FFF3DE', '#C28C2C'],
  kalash: ['#D5742F', '#35A85C', '#FFD75E', '#7B4C2B'],
  krishna: ['#2FB4D6', '#22A06B', '#F0BE60', '#1F529E'],
  matki: ['#CE6838', '#F0BB48', '#FFF3DE', '#974321'],
  bow: ['#B6713C', '#CF3440', '#98A7B9', '#6D4C31'],
  gada: ['#F0A51C', '#CF3440', '#FFCC48', '#A36913'],
  chariot: ['#CF3440', '#FFB62E', '#FFEABF', '#7A3E20'],
  bonfire: ['#FF8F24', '#FFB62E', '#FFD75E', '#7B4C2B'],
  kite: ['#E0453F', '#2F9BEF', '#FFCB33', '#35A85C'],
  wheat: ['#F0BA44', '#DDA12E', '#FFD87C', '#A57420'],
  dhol: ['#C4602F', '#E6D0A6', '#FFF3DE', '#7A3E20'],
  pongal: ['#CE6838', '#41A65A', '#FFF3DE', '#883F1E'],
  gudi: ['#D23A68', '#FFC93E', '#DF8B3C', '#A5733B'],
  eid: ['#1D9678', '#F0A51C', '#FFCF5C', '#966814'],
  gurdwara: ['#F0B236', '#CBD6E2', '#FFF9EC', '#875A14'],
  tree: ['#FFC93E', '#1D874A', '#38A762', '#85492A'],
  egg: ['#4FBFA9', '#F5A3B6', '#FFE08C', '#2F86DC'],
  wheel: ['#DF9A18', '#F3B93E', '#FFF3DE', '#B27A1E'],
  yoga: ['#1B9486', '#98D3F2', '#FFFFFF', '#B4764A'],
  glasses: ['#CBE4F6', '#CBE4F6', '#EDF6FC', '#3E4F66'],
};
const FLAG = { a: '#FF671F', b: '#046A38', c: '#FFFFFF', d: '#06038D' };

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (hex, to, t) => {
  const end = rgb(to);
  return `#${rgb(hex).map((v, i) => Math.round(v + (end[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
};

// Shading keeps the hue alive: yellows deepen to amber, greens to forest, blues to navy, whites to cool grey.
function tones(hex) {
  const [r, g, b] = rgb(hex);
  if (Math.min(r, g, b) > 214) return ['#FFFFFF', hex, mix(hex, r > b + 6 ? '#C79A5C' : '#7F97B5', 0.34)];
  const deep = g > r && g > b ? '#06402A' : r > b ? '#8F2C00' : '#0A2C66';
  return [mix(hex, '#FFFFFF', 0.26), hex, mix(hex, deep, 0.26)];
}

export function artSrc(id) {
  const [a, b, c, d] = PALETTE[id] || [];
  const colors = Object.entries({ a, b, c, d, f: '#FF8F24', y: '#FFE08C' }).filter(([, hex]) => hex);
  const stops = (list) => list.map((hex, i) => `<stop offset="${i / 2}" stop-color="${hex}"/>`).join('');
  const defs = colors.map(([k, hex]) => `<linearGradient id="g${k}" x1=".1" y1="0" x2=".9" y2="1">${stops(tones(hex))}</linearGradient>`
    + `<linearGradient id="s${k}" gradientUnits="userSpaceOnUse" x1="60" y1="20" x2="340" y2="380">${stops(tones(hex))}</linearGradient>`).join('');
  const ink = id === 'flag' ? FLAG : { a: 'url(#ga)', b: 'url(#gb)', c: 'url(#gc)', d: 'url(#gd)' };
  const body = DRAW[id](ink).replaceAll('var(--sh)', '#16263C');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><defs>${defs}<filter id="sh" x="-40%" y="-40%" width="180%" height="190%"><feOffset dy="8"/><feGaussianBlur stdDeviation="9"/></filter></defs>${body}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
