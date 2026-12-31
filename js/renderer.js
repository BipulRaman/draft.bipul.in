// Canvas renderer for square posts. Everything is laid out in a 1080 × 1080 coordinate space and
// scaled at draw time, so the live preview, the thumbnails and the exported file are one picture.
// The visual language is Fluent: Segoe type, soft light, white cards and gentle depth.

export const POST_SIZE = 1080;
export const ZOOM_RANGE = { min: 1, max: 4 };
const FONT_STACK = '"Segoe UI Variable Display", "Segoe UI", Selawik, "Nirmala UI", "Noto Sans Devanagari", system-ui, sans-serif';
const QUOTE_STACK = `Lora, ${FONT_STACK}`;
const MONO_STACK = `"Cascadia Mono", ${FONT_STACK}`;

const TAU = Math.PI * 2;
const S = POST_SIZE;
const M = 64;
const LOGO = 80;
const HEAD_Y = 51;
const UNDER_HEAD = HEAD_Y + LOGO + 19;
const TEXT_TOP = UNDER_HEAD + 20; // where capitals start when a post opens with text instead of a card
const BOTTOM = 1016;

const hasLetterSpacing = typeof CanvasRenderingContext2D !== 'undefined' && 'letterSpacing' in CanvasRenderingContext2D.prototype;
const segmenter = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;

let unit = 1;

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const alpha = (hex, a) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};
// t > 0 mixes towards white, t < 0 towards black.
const shade = (hex, t) => {
  const n = parseInt(hex.slice(1), 16);
  const to = t > 0 ? 255 : 0;
  return `#${[16, 8, 0].map((b) => Math.round(((n >> b) & 255) + (to - ((n >> b) & 255)) * Math.abs(t)).toString(16).padStart(2, '0')).join('')}`;
};
const graphemes = (s) => (segmenter ? Array.from(segmenter.segment(s), (x) => x.segment) : Array.from(s));

// ---------------------------------------------------------------- images

const imageSize = (img) => ({ w: img.naturalWidth || img.width || 512, h: img.naturalHeight || img.height || 512 });

// Shrinking a large photo in one canvas step looks rough, so each source keeps a cached chain of
// high-quality halvings and draws from the closest one.
const levelCache = new WeakMap();
function mipLevels(img) {
  let chain = levelCache.get(img);
  if (chain) return chain;
  let { w, h } = imageSize(img);
  let src = img;
  chain = [{ src, w, h }];
  while (w > 48 && h > 48) {
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(w / 2));
    canvas.height = Math.max(1, Math.round(h / 2));
    const c = canvas.getContext('2d');
    c.imageSmoothingQuality = 'high';
    c.drawImage(src, 0, 0, canvas.width, canvas.height);
    src = canvas;
    w = canvas.width;
    h = canvas.height;
    chain.push({ src, w, h });
  }
  levelCache.set(img, chain);
  return chain;
}

function drawImageSmooth(ctx, img, x, y, w, h, scale = unit) {
  const need = Math.max(w, h) * scale;
  const chain = mipLevels(img);
  let pick = chain[0];
  for (const level of chain) {
    if (Math.max(level.w, level.h) < need) break;
    pick = level;
  }
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(pick.src, x, y, w, h);
}

// Fits the whole logo inside a square box centred on (cx, cy), keeping its proportions.
export function drawLogo(ctx, img, cx, cy, box, scale = unit) {
  const { w, h } = imageSize(img);
  const s = box / Math.max(w, h);
  drawImageSmooth(ctx, img, cx - (w * s) / 2, cy - (h * s) / 2, w * s, h * s, scale);
}

// ---------------------------------------------------------------- shapes

const circle = (ctx, cx, cy, r) => {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, TAU);
  ctx.closePath();
};
const arch = (ctx, x, y, w, h) => {
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + w / 2);
  ctx.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
};
const rect = (ctx, x, y, w, h, r = 0) => {
  ctx.beginPath();
  if (r) ctx.roundRect(x, y, w, h, r);
  else ctx.rect(x, y, w, h);
  ctx.closePath();
};
const paint = (ctx, color) => {
  ctx.fillStyle = color;
  ctx.fill();
};
const lin = (ctx, x0, y0, x1, y1, colors) => {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c));
  return g;
};

// ---------------------------------------------------------------- materials

// Canvas shadows ignore the transform, so their sizes are scaled by hand.
function shadow(ctx, color, blur, y) {
  ctx.shadowColor = color;
  ctx.shadowBlur = blur * unit;
  ctx.shadowOffsetY = y * unit;
}

// A shadow around a shape but not underneath it, so translucent cards stay clean.
function lift(ctx, T, shape, blur = 44, y = 16, a = 0.2) {
  ctx.save();
  const outside = new Path2D();
  outside.rect(-S, -S, S * 3, S * 3);
  outside.addPath(shape);
  ctx.clip(outside, 'evenodd');
  shadow(ctx, alpha(T.d, a), blur, y);
  ctx.fillStyle = '#000000';
  ctx.fill(shape);
  ctx.restore();
}

// Acrylic: a translucent sheet with a bright edge, floating over the bloom.
function acrylic(ctx, T, shape) {
  lift(ctx, T, shape);
  ctx.fillStyle = 'rgba(255,255,255,0.66)';
  ctx.fill(shape);
  ctx.strokeStyle = 'rgba(255,255,255,0.95)';
  ctx.lineWidth = 2;
  ctx.stroke(shape);
}
function disc(ctx, T, cx, cy, r) {
  const shape = new Path2D();
  shape.arc(cx, cy, r, 0, TAU);
  acrylic(ctx, T, shape);
}

function backdrop(ctx, T) {
  ctx.fillStyle = T.base;
  ctx.fillRect(0, 0, S, S);
  [[900, 160, 640], [1040, 960, 620], [60, 1000, 580], [120, 80, 500]].forEach(([x, y, r], i) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    [[0, 0.8], [0.35, 0.74], [0.6, 0.45], [0.8, 0.17], [1, 0]].forEach(([at, a]) => g.addColorStop(at, alpha(T.blobs[i], a)));
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  });
}

function seeded(text) {
  let seed = 2166136261;
  for (const ch of text) seed = Math.imul(seed ^ ch.codePointAt(0), 16777619);
  return () => {
    seed = Math.imul(seed ^ (seed >>> 15), 2246822519) + 0x9e3779b9;
    return ((seed ^ (seed >>> 13)) >>> 0) / 4294967296;
  };
}

// The i-th accent as a gradient, deepened until white text on it reaches 3.3:1 contrast.
const luminance = (hex) => [0.2126, 0.7152, 0.0722].reduce((sum, w, i) => {
  const v = parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) / 255;
  return sum + w * (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
}, 0);
function accent(T, i) {
  if (!T.multi) return T.fill;
  let c = T.multi[i % T.multi.length];
  while (1.05 / (luminance(c) + 0.05) < 3.3) c = shade(c, -0.04);
  return [c, shade(c, -0.2)];
}

const accents = (T) => T.multi || [shade(T.fill[0], 0.4), T.b, T.fill[0], shade(T.fill[1], 0.1)];

// Quiet rings of light behind the main picture of a post.
function rings(ctx, x, y, r) {
  [1.62, 1.31].forEach((k) => {
    circle(ctx, x, y, r * k);
    paint(ctx, 'rgba(255,255,255,0.36)');
  });
}

// A white card floating over the background.
function sheet(ctx, T, x, y, w, h, r = 40, a = 0.95) {
  const shape = new Path2D();
  shape.roundRect(x, y, w, h, r);
  lift(ctx, T, shape, 56, 22, 0.2);
  ctx.fillStyle = `rgba(255,255,255,${a})`;
  ctx.fill(shape);
}

// 3D stickers with a soft shadow. spots: [x, y, size, rotation in degrees], one per sticker; the first sticker lies on top.
function drawStickers(ctx, T, stickers, spots) {
  for (let i = Math.min(stickers.length, spots.length) - 1; i >= 0; i -= 1) {
    const [x, y, size, turn = 0] = spots[i];
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((turn * Math.PI) / 180);
    shadow(ctx, alpha(T.d, 0.26), size * 0.13, size * 0.07);
    drawImageSmooth(ctx, stickers[i], -size / 2, -size / 2, size, size);
    ctx.restore();
  }
}
const wash = (T) => shade(T.fill[0], 0.87);

// Fills a shape with the post's photo, or with a simple figure while there is none.
// px/py (−1…1) pan within the overflow, so the photo always covers the shape.
function drawPhoto(ctx, m, T, shape, x, y, w, h, { fill = null, figure = true } = {}) {
  ctx.save();
  shape(ctx, x, y, w, h);
  paint(ctx, fill || lin(ctx, x, y, x + w, y + h, [shade(T.fill[0], 0.7), shade(T.fill[0], 0.36)]));
  ctx.clip();
  const box = { x, y, w, h };
  let geometry = { box, maxX: 0, maxY: 0, empty: true };
  if (m.photo) {
    const { image, tx } = m.photo;
    const s = Math.max(w / image.width, h / image.height) * clamp(tx.zoom, ZOOM_RANGE.min, ZOOM_RANGE.max);
    const iw = image.width * s;
    const ih = image.height * s;
    const maxX = (iw - w) / 2;
    const maxY = (ih - h) / 2;
    drawImageSmooth(ctx, image, x + w / 2 - iw / 2 + clamp(tx.px, -1, 1) * maxX, y + h / 2 - ih / 2 + clamp(tx.py, -1, 1) * maxY, iw, ih);
    geometry = { box, maxX, maxY };
  } else if (figure) {
    const r = Math.min(w, h) * 0.18;
    const cx = x + w / 2;
    const cy = y + h * 0.4;
    circle(ctx, cx, cy, r);
    paint(ctx, 'rgba(255,255,255,0.92)');
    arch(ctx, cx - r * 2, cy + r * 1.35, r * 4, h);
    paint(ctx, lin(ctx, 0, cy + r, 0, y + h, ['rgba(255,255,255,0.92)', 'rgba(255,255,255,0.6)']));
  }
  ctx.restore();
  return geometry;
}

// The person: a round photo in a glass ring.
function persona(ctx, m, T, cx, cy, r) {
  disc(ctx, T, cx, cy, r);
  const i = r - Math.max(10, r * 0.07);
  return drawPhoto(ctx, m, T, round, cx - i, cy - i, i * 2, i * 2);
}
const tile = (ctx, x, y, w, h, r = 36) => rect(ctx, x, y, w, h, r);

const round = (ctx, x, y, w) => circle(ctx, x + w / 2, y + w / 2, w / 2);

// ---------------------------------------------------------------- text

// weight can carry a style: 'italic 400' for quotes, 'mono 400' for body text, links and addresses.
// Mono letters look larger, so they are drawn smaller.
function setFont(ctx, weight, size, tracking = 0) {
  const [style, w] = String(weight).split(' ');
  if (style === 'mono') {
    ctx.font = `${w} ${size * 0.93}px ${MONO_STACK}`;
    tracking = -0.02;
  } else ctx.font = `${weight} ${size}px ${style === 'italic' ? QUOTE_STACK : FONT_STACK}`;
  if (hasLetterSpacing) ctx.letterSpacing = `${(tracking * size).toFixed(2)}px`;
}

export function cleanText(text) {
  return String(text ?? '')
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function wrap(ctx, text, maxWidth) {
  const lines = [];
  for (const para of text.split('\n')) {
    const words = para.split(' ').filter(Boolean);
    if (!words.length) {
      lines.push('');
      continue;
    }
    let line = '';
    for (const word of words) {
      const candidate = line ? `${line} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        line = candidate;
        continue;
      }
      if (line) lines.push(line);
      if (ctx.measureText(word).width <= maxWidth) {
        line = word;
        continue;
      }
      let chunk = '';
      for (const g of graphemes(word)) {
        if (chunk && ctx.measureText(chunk + g).width > maxWidth) {
          // Long links break after a separator where there is one, not in the middle of a word.
          const cut = /^.*[/?&=_.-]/.exec(chunk)?.[0].length || 0;
          const at = cut > chunk.length * 0.4 ? cut : chunk.length;
          lines.push(chunk.slice(0, at));
          chunk = chunk.slice(at) + g;
        } else {
          chunk += g;
        }
      }
      line = chunk;
    }
    lines.push(line);
  }
  return lines;
}

// Like CSS text-wrap: balance — the narrowest width that keeps the same number of lines and breaks no word.
function wrapBalanced(ctx, text, maxWidth) {
  const greedy = wrap(ctx, text, maxWidth);
  if (greedy.length < 2) return greedy;
  let lo = Math.min(maxWidth, Math.max(maxWidth * 0.35, ...text.split(/\s+/).map((word) => ctx.measureText(word).width)));
  let hi = maxWidth;
  for (let i = 0; i < 12; i += 1) {
    const mid = (lo + hi) / 2;
    if (wrap(ctx, text, mid).length > greedy.length) lo = mid;
    else hi = mid;
  }
  return wrap(ctx, text, hi);
}

function ellipsize(ctx, line, width) {
  let parts = graphemes(line);
  while (parts.length && ctx.measureText(`${parts.join('')}…`).width > width) parts = parts.slice(0, -1);
  return `${parts.join('').replace(/[\s,.;:–—-]+$/u, '')}…`;
}

// Picks the largest size in [min, max × k] that fits within the line limit without breaking a word;
// truncates at min. k only lowers the ceiling, so text never drops below its legible minimum.
function fit(ctx, text, spec, k = 1) {
  const value = cleanText(text);
  if (!value) return null;
  const { weight, min, width, track = 0 } = spec;
  const words = value.split(/\s+/);
  const layout = (size) => {
    setFont(ctx, weight, size, track);
    return spec.balance ? wrapBalanced(ctx, value, width) : wrap(ctx, value, width);
  };
  // spec.breakable: links may break across lines, so they don't have to shrink until they fit on one.
  const breaksWord = () => !spec.breakable && words.some((word) => ctx.measureText(word).width > width);
  let size = Math.max(min, spec.max * k);
  let lines = layout(size);
  while ((lines.length > spec.lines || breaksWord()) && size > min) {
    size = Math.max(min, size - Math.max(0.5, size * 0.03));
    lines = layout(size);
  }
  // spec.prefer: shrink to this share of the size if that keeps a short text on one line.
  if (spec.prefer && lines.length > 1) {
    const small = Math.max(min, size * spec.prefer);
    if (layout(small).length === 1) {
      size = small;
      while (layout(size * 1.02).length === 1) size *= 1.02;
    }
    lines = layout(size);
  }
  const truncated = lines.length > spec.lines;
  if (truncated) {
    lines = lines.slice(0, spec.lines);
    lines[lines.length - 1] = ellipsize(ctx, lines[lines.length - 1], width);
  }
  const lineH = size * spec.lh;
  return { weight, track, size, lines, widths: lines.map((l) => ctx.measureText(l).width), lineH, height: lines.length * lineH, truncated };
}

function drawBlock(ctx, block, x, top, color, align = 'left') {
  setFont(ctx, block.weight, block.size, block.track);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  const wide = Math.max(...block.widths);
  const start = align === 'center' ? x - wide / 2 : align === 'right' ? x - wide : x;
  ctx.fillStyle = Array.isArray(color) ? lin(ctx, start, 0, start + wide, 0, color) : color;
  block.lines.forEach((line, i) => {
    const w = block.widths[i];
    // Large letters carry blank space on their sides, so they are lined up by their ink instead.
    const ink = ctx.measureText(line);
    const nudge = align === 'right' ? w - ink.actualBoundingBoxRight : align === 'left' && !String(block.weight).startsWith('mono') ? ink.actualBoundingBoxLeft : 0;
    const left = (align === 'center' ? x - w / 2 : align === 'right' ? x - w : x) + nudge;
    ctx.fillText(line, left, top + i * block.lineH + block.lineH / 2 + block.size * 0.35);
  });
  if (hasLetterSpacing) ctx.letterSpacing = '0px';
}

const TITLE = { weight: 600, min: 46, lh: 1.1, track: -0.022, balance: true };
// Reading text has one size on every post. soft: when space runs short, the headline shrinks first.
const BODY = { weight: 'mono 400', max: 36, min: 25, lines: 4, lh: 1.36, soft: true };
const LEAD = { weight: 400, max: 38, min: 26, lines: 1, lh: 1.25, soft: true };
const LINK = { weight: 600, max: 34, min: 24, lines: 1, lh: 1.25, soft: true };
const URL_LINE = { ...LINK, weight: 'mono 600' };

// Space between fields, from the lowest letters above to the capitals below, so a gap looks the same
// whatever the type sizes. FLOW continues the same sentence at its normal line spacing.
const GAP = { lead: 24, name: 28, text: 32, chip: 30 };
const FLOW = null;
const capTop = (it) => (it.chip ? 0 : it.b.lineH / 2 - it.b.size * 0.36);
const underLetters = (it) => (it.chip ? 0 : it.b.lineH / 2 - it.b.size * 0.56);

// A column of text fields, placed by its letters rather than its line boxes: top is where the first
// capitals start, bottom is where the last letters end. The whole column scales down together until it fits between top and bottom.
// items: [field id, type spec, gap above, colour]
function column(ctx, m, over, box, items) {
  const { x, width, top, bottom, at = 'top', align = 'left' } = box;
  const H = bottom - top;
  let blocks;
  let height;
  let lead;
  const build = (k, cut = 0) => {
    blocks = items
      .map(([id, spec, gap, color]) => ({ id, gap, color, b: fit(ctx, m.values[id], { width: width - (spec.chip ? 52 : 0), ...spec, lines: Math.max(1, spec.lines - cut) }, spec.soft ? Math.min(1, k + 0.3) : k), chip: spec.chip }))
      .filter((it) => it.b);
    blocks.forEach((it, i) => {
      it.h = it.b.height + (it.chip ? 24 : 0);
      it.gap = !i || it.gap === FLOW ? 0 : it.gap * Math.max(k, 0.65) - underLetters(blocks[i - 1]) - capTop(it);
    });
    lead = blocks.length ? capTop(blocks[0]) : 0;
    height = blocks.reduce((sum, it) => sum + it.h + it.gap, 0) - lead - (blocks.length ? underLetters(blocks[blocks.length - 1]) : 0);
  };
  build(1);
  for (let k = 0.95; height > H && k > 0.3; k -= 0.05) build(k);
  for (let cut = 1; height > H && cut < 4; cut += 1) build(0.3, cut);
  let y = at === 'bottom' ? bottom - height : at === 'center' ? top + (H - height) / 2 : top;
  y = Math.max(top, y);
  const end = y + height;
  y -= lead;
  blocks.forEach((it) => {
    y += it.gap;
    if (it.chip) {
      const w = Math.max(...it.b.widths) + 52;
      rect(ctx, align === 'center' ? x - w / 2 : x, y, w, it.h, Math.min(it.h / 2, 32));
      paint(ctx, it.chip);
      drawBlock(ctx, it.b, align === 'center' ? x : x + 26, y + 12, it.color, align);
    } else drawBlock(ctx, it.b, x, y, it.color, align);
    if (it.b.truncated) over.add(it.id);
    y += it.h;
  });
  return end;
}

// ---------------------------------------------------------------- heading

// The same heading on every post: logo and name on the left, website and handle on the right.
// It takes no layout options, so no composition can move, restyle or drop a part of it.
function heading(ctx, m, T, over) {
  const cy = HEAD_Y + LOGO / 2;
  const right = S - M;
  let x = M;
  if (m.brand.showLogo !== false) {
    // The logo starts exactly on the margin, whatever its proportions.
    const { w, h } = m.logo ? imageSize(m.logo) : { w: 1, h: 1 };
    const wide = (LOGO * w) / Math.max(w, h);
    if (m.logo) drawLogo(ctx, m.logo, x + wide / 2, cy, LOGO);
    x += wide + 18;
  }
  const line = (text, weight, max, width) => fit(ctx, text, { weight, max, min: 21, lines: 1, lh: 1.2, width, track: weight === 600 ? -0.01 : 0 });
  const name = line(m.brand.name, 600, 50, (right - x) * 0.5);
  const tag = line(m.brand.tagline, 'mono 400', 35, right - x - (name ? name.widths[0] + 28 : 0));
  // Both texts stand on one baseline, set by the name so its capitals stay centred on the logo.
  const base = cy + (name || tag)?.size * 0.35;
  const onBase = (block) => base - block.lineH / 2 - block.size * 0.35;
  if (name) drawBlock(ctx, name, x, onBase(name), T.ink);
  if (tag) drawBlock(ctx, tag, right, onBase(tag), T.soft, 'right');
  if (name?.truncated) over.add('brandName');
  if (tag?.truncated) over.add('brandTagline');
}

// ---------------------------------------------------------------- compositions

const emptyPhoto = (x, y, w, h) => ({ box: { x, y, w, h }, maxX: 0, maxY: 0, empty: true });

// Project launch: a desktop window rising from the bottom edge. The stickers stand in it; with a screenshot, they move to the top right corner.
function launch(ctx, m, T, over) {
  heading(ctx, m, T, over);
  const icon = m.photo && m.stickers.length;
  if (icon) drawStickers(ctx, T, m.stickers, [[S - M - 96, TEXT_TOP + 82, 184], [S - M - 150, TEXT_TOP + 214, 88, -10], [S - M - 44, TEXT_TOP + 222, 78, 10]]);
  column(ctx, m, over, { x: M, width: S - M * 2 - (icon ? 214 : 0), top: TEXT_TOP, bottom: 566 }, [
    ['leadin', LEAD, 0, T.soft],
    ['headline', { ...TITLE, max: 148, lines: 2 }, GAP.lead, T.title || T.ink],
    ['body', { ...BODY, lines: 3 }, GAP.text, T.ink],
    ['cta', { ...URL_LINE, chip: wash(T) }, GAP.chip, T.hi],
  ]);
  const w = { x: M, y: 616, w: S - M * 2, h: 560, bar: 62 };
  sheet(ctx, T, w.x, w.y, w.w, w.h, 26, 1);
  ctx.save();
  tile(ctx, w.x, w.y, w.w, w.h, 26);
  ctx.clip();
  const body = [w.x, w.y + w.bar, w.w, S - w.y - w.bar];
  const photo = drawPhoto(ctx, m, T, rect, ...body, { figure: false, fill: lin(ctx, 0, body[1], 0, S, [wash(T), shade(T.fill[0], 0.62)]) });
  if (!m.photo) {
    [330, 240, 160].forEach((r) => {
      circle(ctx, S / 2, body[1] + body[3] / 2, r);
      paint(ctx, 'rgba(255,255,255,0.34)');
    });
  }
  ctx.restore();
  if (!m.photo) drawStickers(ctx, T, m.stickers, [[S / 2, 872, 330], [244, 900, 176, -8], [S - 244, 900, 176, 8]]);
  ctx.strokeStyle = T.ink;
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  const cy = w.y + w.bar / 2;
  const right = w.x + w.w - 36;
  ctx.beginPath();
  ctx.moveTo(right - 146, cy);
  ctx.lineTo(right - 128, cy);
  ctx.roundRect(right - 77, cy - 9, 18, 18, 4);
  ctx.moveTo(right - 9, cy - 9);
  ctx.lineTo(right + 9, cy + 9);
  ctx.moveTo(right + 9, cy - 9);
  ctx.lineTo(right - 9, cy + 9);
  ctx.stroke();
  tile(ctx, w.x + 24, cy - 13, 26, 26, 7);
  paint(ctx, lin(ctx, w.x + 24, cy - 13, w.x + 50, cy + 13, T.fill));
  const title = fit(ctx, cleanText(m.values.headline).replace(/\n/g, ' '), { weight: 'mono 400', max: 25, min: 25, lines: 1, lh: 1.2, width: 500 });
  if (title) drawBlock(ctx, title, w.x + 64, cy - title.height / 2, T.ink);
  return photo;
}

// Fluent System Icons (filled, 24 px grid).
const ICONS = typeof Path2D === 'undefined' ? {} : {
  date: new Path2D('M21 8.5V17.75C21 19.5449 19.5449 21 17.75 21H6.25C4.45507 21 3 19.5449 3 17.75V8.5H21ZM7.25 15C6.55964 15 6 15.5596 6 16.25C6 16.9404 6.55964 17.5 7.25 17.5C7.94036 17.5 8.5 16.9404 8.5 16.25C8.5 15.5596 7.94036 15 7.25 15ZM12 15C11.3096 15 10.75 15.5596 10.75 16.25C10.75 16.9404 11.3096 17.5 12 17.5C12.6904 17.5 13.25 16.9404 13.25 16.25C13.25 15.5596 12.6904 15 12 15ZM7.25 10.5C6.55964 10.5 6 11.0596 6 11.75C6 12.4404 6.55964 13 7.25 13C7.94036 13 8.5 12.4404 8.5 11.75C8.5 11.0596 7.94036 10.5 7.25 10.5ZM12 10.5C11.3096 10.5 10.75 11.0596 10.75 11.75C10.75 12.4404 11.3096 13 12 13C12.6904 13 13.25 12.4404 13.25 11.75C13.25 11.0596 12.6904 10.5 12 10.5ZM16.75 10.5C16.0596 10.5 15.5 11.0596 15.5 11.75C15.5 12.4404 16.0596 13 16.75 13C17.4404 13 18 12.4404 18 11.75C18 11.0596 17.4404 10.5 16.75 10.5ZM17.75 3C19.5449 3 21 4.45507 21 6.25V7H3V6.25C3 4.45507 4.45507 3 6.25 3H17.75Z'),
  time: new Path2D('M15.25 13.5H11.25C10.836 13.5 10.5 13.164 10.5 12.75V6.75C10.5 6.336 10.836 6 11.25 6C11.664 6 12 6.336 12 6.75V12H15.25C15.664 12 16 12.336 16 12.75C16 13.164 15.664 13.5 15.25 13.5ZM12 2C6.478 2 2 6.478 2 12C2 17.522 6.478 22 12 22C17.522 22 22 17.522 22 12C22 6.478 17.522 2 12 2Z'),
  venue: new Path2D('M5.84324 4.56908C9.24363 1.16873 14.7563 1.1687 18.1566 4.56908C21.5568 7.96947 21.5569 13.4822 18.1566 16.8825L16.9701 18.0563C16.0953 18.915 14.9596 20.0193 13.5639 21.3688C12.6918 22.2118 11.308 22.2118 10.436 21.3688L6.94479 17.9723C6.50618 17.5416 6.13901 17.1783 5.84324 16.8825C2.44289 13.4821 2.44299 7.96948 5.84324 4.56908ZM11.9994 8.0007C10.3426 8.00073 8.99946 9.34385 8.99946 11.0007C8.99962 12.6574 10.3427 14.0006 11.9994 14.0007C13.6562 14.0007 14.9993 12.6574 14.9994 11.0007C14.9994 9.34383 13.6563 8.0007 11.9994 8.0007Z'),
  cta: new Path2D('M9 7C9.55228 7 10 7.44772 10 8C10 8.51284 9.61396 8.93551 9.11662 8.99327L9 9H7C5.34315 9 4 10.3431 4 12C4 13.5977 5.24892 14.9037 6.82373 14.9949L7 15H9C9.55228 15 10 15.4477 10 16C10 16.5128 9.61396 16.9355 9.11662 16.9933L9 17H7C4.23858 17 2 14.7614 2 12C2 9.31125 4.12231 7.11818 6.78311 7.00462L7 7H9ZM17 7C19.7614 7 22 9.23858 22 12C22 14.6888 19.8777 16.8818 17.2169 16.9954L17 17H15C14.4477 17 14 16.5523 14 16C14 15.4872 14.386 15.0645 14.8834 15.0067L15 15H17C18.6569 15 20 13.6569 20 12C20 10.4023 18.7511 9.09634 17.1763 9.00509L17 9H15C14.4477 9 14 8.55228 14 8C14 7.48716 14.386 7.06449 14.8834 7.00673L15 7H17ZM7 11H17C17.5523 11 18 11.4477 18 12C18 12.5128 17.614 12.9355 17.1166 12.9933L17 13H7C6.44772 13 6 12.5523 6 12C6 11.4872 6.38604 11.0645 6.88338 11.0067L7 11H17H7Z'),
};

// Talk: the topic across the full width, then when and where beside the speaker. The link has its own
// full-width bar, so even a long meeting link stays in one piece.
function talk(ctx, m, T, over) {
  const W = S - M * 2;
  const badge = (id, x, y, i) => {
    tile(ctx, x, y, 64, 64, 18);
    paint(ctx, lin(ctx, x, y, x + 64, y + 64, accent(T, i)));
    ctx.save();
    ctx.translate(x + 14, y + 14);
    ctx.scale(1.5, 1.5);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill(ICONS[id]);
    ctx.restore();
  };
  heading(ctx, m, T, over);
  column(ctx, m, over, { x: M, width: W, top: TEXT_TOP, bottom: 440 }, [
    ['leadin', LEAD, 0, T.soft],
    ['headline', { ...TITLE, max: 116, min: 40, lines: 3 }, GAP.lead, T.title || T.ink],
  ]);

  const link = fit(ctx, m.values.cta, { weight: 'mono 600', max: 36, min: 21, lines: 4, lh: 1.24, width: W - 160, prefer: 0.7, breakable: true });
  let bottom = BOTTOM;
  if (link) {
    const h = Math.max(108, link.height + 44);
    const y = BOTTOM - h;
    sheet(ctx, T, M, y, W, h, 36);
    badge('cta', M + 32, y + (h - 64) / 2, 3);
    drawBlock(ctx, link, M + 120, y + (h - link.height) / 2, T.hi);
    if (link.truncated) over.add('cta');
    bottom = y - 24;
  }

  const y = 480;
  const H = bottom - y;
  const ids = ['date', 'time', 'venue'].filter((id) => cleanText(m.values[id]));
  const picture = Boolean(m.photo || m.stickers.length);
  const card = ids.length ? (picture ? 628 : W) : 0;
  let photo = null;
  let around = [];
  if (picture) {
    const p = { x: M + (card ? card + 24 : 0), w: W - (card ? card + 24 : 0) };
    const cx = p.x + p.w / 2;
    const cy = y + H / 2;
    const shape = new Path2D();
    shape.roundRect(p.x, y, p.w, H, 40);
    lift(ctx, T, shape, 56, 22, 0.2);
    photo = drawPhoto(ctx, m, T, (c, ...a) => tile(c, ...a, 40), p.x, y, p.w, H, { figure: false, fill: lin(ctx, 0, y, 0, y + H, [wash(T), shade(T.fill[0], 0.62)]) });
    if (!m.photo) {
      ctx.save();
      ctx.clip(shape);
      rings(ctx, cx, cy, 128);
      ctx.restore();
    }
    around = m.photo
      ? [[p.x + p.w - 52, y + H - 52, 168, 6], [p.x + 8, y + 12, 104, -10], [p.x + p.w - 8, y + 6, 84, 10]]
      : [[cx, cy, Math.min(p.w - 40, H - 90, 300)], [p.x + 20, y + 24, 104, -10], [p.x + p.w - 16, y + H - 24, 96, 10]];
  }
  if (card) sheet(ctx, T, M, y, card, H);
  drawStickers(ctx, T, m.stickers, around);
  if (!card) return photo;

  const gap = 20;
  const spec = { weight: 'mono 600', min: 24, lines: 3, lh: 1.2, width: card - 156, prefer: 0.82 };
  let size = 36;
  let rows;
  let total;
  do {
    rows = ids.map((id) => fit(ctx, m.values[id], { ...spec, max: size }));
    // One size for all three, set by the longest.
    const same = Math.min(...rows.map((b) => b.size));
    rows = ids.map((id) => fit(ctx, m.values[id], { ...spec, max: same, prefer: 0 }));
    total = rows.reduce((sum, b) => sum + Math.max(64, b.height), 0) + gap * (rows.length - 1);
    size -= 1;
  } while (total > H - 56 && size >= 24);
  const extra = Math.min(28, Math.max(0, H - 56 - total) / (rows.length + 1));
  let top = y + (H - total - extra * (rows.length - 1)) / 2;
  rows.forEach((b, i) => {
    const h = Math.max(64, b.height);
    badge(ids[i], M + 32, top + (h - 64) / 2, i);
    drawBlock(ctx, b, M + 120, top + (h - b.height) / 2, T.ink);
    if (b.truncated) over.add(ids[i]);
    top += h + gap + extra;
  });
  return photo;
}

// Milestone: a tall photo beside the story.
function milestone(ctx, m, T, over) {
  heading(ctx, m, T, over);
  const p = { x: 552, y: UNDER_HEAD, w: S - M - 552, h: BOTTOM - UNDER_HEAD };
  const shape = new Path2D();
  shape.roundRect(p.x, p.y, p.w, p.h, 44);
  lift(ctx, T, shape, 56, 22, 0.22);
  const photo = drawPhoto(ctx, m, T, (c, ...a) => tile(c, ...a, 44), p.x, p.y, p.w, p.h);
  drawStickers(ctx, T, m.stickers, [[M + 104, UNDER_HEAD + 108, 208], [M + 262, UNDER_HEAD + 66, 112, 8], [M + 330, UNDER_HEAD + 164, 88, -8]]);
  column(ctx, m, over, { x: M, width: 448, top: m.stickers.length ? 384 : UNDER_HEAD, bottom: BOTTOM, at: 'bottom' }, [
    ['leadin', { ...LEAD, lines: 2, prefer: 0.8 }, 0, T.soft],
    ['headline', { ...TITLE, max: 104, min: 40, lines: 4 }, GAP.lead, T.title || T.ink],
    ['subtitle', { ...LINK, lines: 2, chip: wash(T) }, GAP.chip, T.hi],
    ['message', { ...BODY, lines: 7 }, GAP.text, T.ink],
  ]);
  return photo;
}

// Tips: one card, big coloured numbers and hairlines between the points.
function tips(ctx, m, T, over) {
  heading(ctx, m, T, over);
  drawStickers(ctx, T, m.stickers, [[S - M - 126, 290, 226], [S - M - 246, 206, 92, -10], [S - M - 22, 398, 84, 10]]);
  column(ctx, m, over, { x: M, width: m.stickers.length ? 640 : S - M * 2, top: TEXT_TOP, bottom: 402, at: 'center' }, [['headline', { ...TITLE, max: 92, lines: 3 }, 0, T.ink]]);
  const all = cleanText(m.values.points).split('\n').filter(Boolean);
  const points = all.slice(0, 4);
  if (all.length > 4) over.add('points');
  const cta = fit(ctx, m.values.cta, { ...LINK, width: S - M * 2 - 96 });
  if (cta?.truncated) over.add('cta');
  if (!points.length && !cta) return null;
  const c = { x: M, y: 444, w: S - M * 2, h: BOTTOM - 444 };
  sheet(ctx, T, c.x, c.y, c.w, c.h);
  const foot = cta ? cta.height + 40 : 0;
  if (cta) drawBlock(ctx, cta, c.x + 48, c.y + c.h - 40 - cta.height, T.hi);
  if (!points.length) return null;
  const h = Math.min(150, (c.h - 36 - foot) / points.length);
  const width = c.w - 96 - 84;
  let size = 36;
  let rows;
  do {
    rows = points.map((text) => fit(ctx, text, { weight: 'mono 400', max: size, min: Math.min(size, 26), lines: 2, lh: 1.3, width }));
    size -= 1;
    // A slightly smaller size is better than one word alone on a second line.
  } while (size >= 26 && rows.some((b) => b.height > h - 18 || (b.lines.length > 1 && size >= 33)));
  let y = c.y + 18 + (c.h - 36 - foot - h * points.length) / 2;
  rows.forEach((b, i) => {
    const n = fit(ctx, String(i + 1), { weight: 600, max: 66, min: 66, lines: 1, lh: 1, width: 80 });
    drawBlock(ctx, n, c.x + 48, y + (h - n.height) / 2, accent(T, i)[0]);
    drawBlock(ctx, b, c.x + 132, y + (h - b.height) / 2, T.ink);
    if (b.truncated) over.add('points');
    y += h;
    if (i < rows.length - 1) {
      ctx.fillStyle = alpha(T.d, 0.12);
      ctx.fillRect(c.x + 132, y - 1, c.w - 180, 2);
    }
  });
  return null;
}

// A pair of quotation marks. Closing marks are the same shape turned around, with (x, y) at their far corner.
function quoteMarks(ctx, T, x, y, k, closing = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(closing ? -k : k, closing ? -k : k);
  [0, 1].forEach((i) => {
    const q = i * 96;
    ctx.beginPath();
    ctx.moveTo(q + 76, 0);
    ctx.bezierCurveTo(q + 26, 14, q, 54, q, 106);
    ctx.arc(q + 37, 106, 37, Math.PI, Math.PI * 3);
    ctx.bezierCurveTo(q + 10, 66, q + 36, 36, q + 76, 26);
    ctx.closePath();
    paint(ctx, lin(ctx, q, 0, q + 76, 140, accent(T, closing ? 1 - i : i)));
  });
  ctx.restore();
}

// Thought: the whole statement on a card between opening and closing quotation marks, signed below.
function thought(ctx, m, T, over) {
  heading(ctx, m, T, over);
  // Quotation marks typed around the text would double the drawn ones.
  const text = cleanText(m.values.quote).replace(/^["“„«]\s*([\s\S]+?)\s*["”“»]$/, '$1');
  if (text) {
    const c = { x: M, y: UNDER_HEAD, w: S - M * 2, h: 658 };
    sheet(ctx, T, c.x, c.y, c.w, c.h, 44);
    quoteMarks(ctx, T, c.x + 48, c.y + 48, 0.54);
    quoteMarks(ctx, T, c.x + c.w - 48, c.y + c.h - 48, 0.54, true);
    column(ctx, { ...m, values: { ...m.values, quote: text } }, over, { x: c.x + 48, width: c.w - 96, top: c.y + 148, bottom: c.y + c.h - 148, at: 'center' }, [
      ['quote', { weight: 'italic 400', max: 74, min: 34, lines: 8, lh: 1.26, track: -0.01, balance: true }, 0, T.soft],
    ]);
  }
  const h = 176;
  const y = S - M - h;
  const pad = m.photo ? 166 : 48;
  const room = S - M * 2 - pad - 56 - [0, 190, 290, 290][m.stickers.length];
  const name = fit(ctx, m.values.name, { ...LINK, max: 44, min: 28, width: room });
  const role = fit(ctx, m.values.subtitle, { ...BODY, weight: 400, max: 33, min: 25, lines: 1, lh: 1.3, width: room });
  let photo = emptyPhoto(M, y, h, h);
  if (name || role) sheet(ctx, T, M, y, pad + 56 + Math.max(name?.widths[0] || 0, role?.widths[0] || 0), h, h / 2);
  if (m.photo) photo = drawPhoto(ctx, m, T, round, M + 16, y + 16, h - 32, h - 32);
  drawStickers(ctx, T, m.stickers, [[S - M - 88, y + 86, 180], [S - M - 220, y + 130, 100, -8], [S - M - 214, y + 34, 78, 8]]);
  const between = name && role ? 6 : 0;
  let top = y + (h - (name?.height || 0) - (role?.height || 0) - between) / 2;
  if (name) {
    drawBlock(ctx, name, M + pad + 22, top, T.ink);
    top += name.height + between;
    if (name.truncated) over.add('name');
  }
  if (role) {
    drawBlock(ctx, role, M + pad + 22, top, T.soft);
    if (role.truncated) over.add('subtitle');
  }
  return photo;
}

// Long post: title and text on one card. A short opening paragraph becomes a larger intro in the
// theme colour, and bullet lists sit in a tinted panel.
function longPost(ctx, m, T, over) {
  heading(ctx, m, T, over);
  const c = { x: M, y: UNDER_HEAD, w: S - M * 2, h: BOTTOM - UNDER_HEAD };
  const P = 42;
  const x = c.x + P;
  const width = c.w - P * 2;
  sheet(ctx, T, c.x, c.y, c.w, c.h, 44);
  const title = cleanText(m.values.headline);
  const body = cleanText(m.values.body);
  // 58 on a long text; larger when there is little to read, so the title always leads.
  const max = clamp(58 + (400 - body.length) * 0.07, 58, 80);
  setFont(ctx, 600, max, TITLE.track);
  // Devanagari and accented capitals rise above Latin ones and need the same space over them.
  const rise = Math.max(0, ctx.measureText(title).actualBoundingBoxAscent - max * 0.76);
  const titleTop = c.y + P + rise;
  const sticker = m.stickers.length > 0;
  drawStickers(ctx, T, m.stickers, [[c.x + c.w - 84, c.y + 56, 144, 6]]);
  const end = column(ctx, m, over, { x, width: width - (sticker ? 124 : 0), top: titleTop, bottom: titleTop + 134 }, [['headline', { ...TITLE, max, min: 42, lines: 2, prefer: 0.86 }, 0, T.title || T.ink]]);
  const start = title ? end + 22 : c.y + (sticker ? 142 : P);
  const H = c.y + c.h - P - start;

  // Paragraphs and lists. fresh: an empty line came before it.
  const blocks = [];
  let fresh = true;
  body.split('\n').forEach((raw) => {
    const text = raw.replace(/^[-*•]\s+/, '');
    const last = blocks[blocks.length - 1];
    if (!raw) fresh = true;
    else {
      if (text === raw) blocks.push({ text, fresh });
      else if (last?.items) last.items.push(text);
      else blocks.push({ items: [text], fresh });
      fresh = false;
    }
  });
  if (!blocks.length) return null;
  const intro = blocks.length > 1 && blocks[0].text?.length <= 130 && Boolean(blocks[1].fresh || blocks[1].items);

  // Heights run from the capitals to the lowest letters, so space above and below the text looks equal.
  // air (0 to 1) opens up lines and paragraphs when the text leaves room.
  const CAP = 0.7;
  const LOW = 0.2;
  const layout = (size, air = 0) => {
    const between = 0.46 + 0.16 * air;
    const rows = [];
    const panels = [];
    // The space under the title grows with the text, so it stays wider than the space between paragraphs.
    let y = title ? size * (0.7 + 0.6 * air) : 0;
    let lonely = 0;
    const put = (text, weight, s, left, w, dot = -1) => {
      setFont(ctx, weight, s);
      const lines = wrap(ctx, text, w);
      if (lines.length > 1 && !lines[lines.length - 1].includes(' ')) lonely += 1;
      lines.forEach((str, i) => {
        if (i) y += between * s;
        rows.push({ str, weight, s, x: left, w, base: y + CAP * s, dot: i ? -1 : dot });
        y += (CAP + LOW) * s;
      });
    };
    blocks.forEach((b, n) => {
      if (n) y += (b.fresh || b.items || blocks[n - 1].items ? 0.95 + 0.85 * air : between) * size;
      if (b.items) {
        const pad = size * 0.9;
        const indent = pad + size * 0.95;
        const top = y;
        y += pad;
        b.items.forEach((text, i) => {
          if (i) y += size * (0.66 + 0.3 * air);
          put(text, 'mono 400', size, indent, width - indent - pad * 0.7, i);
        });
        y += pad;
        panels.push({ y: top, h: y - top });
      } else if (intro && !n) {
        put(b.text, 400, size * 1.22, 0, width);
        y += size * 0.12;
      } else put(b.text, 'mono 400', size, 0, width);
    });
    return { rows, panels, height: y, lonely };
  };
  let size = 48;
  let page = layout(size);
  while (page.height > H && size > 24) {
    size -= 0.5;
    page = layout(size);
  }
  // A slightly smaller size is better than single words alone on a last line.
  for (let s = size - 0.5, low = Math.max(24, size * 0.9); s >= low; s -= 0.5) {
    const next = layout(s);
    if (next.lonely < page.lonely && next.height <= H) {
      size = s;
      page = next;
    }
  }
  for (let air = 0.04; air <= 1; air += 0.04) {
    const next = layout(size, air);
    if (next.height > H) break;
    page = next;
  }
  let { rows, panels } = page;
  if (page.height > H) {
    rows = rows.filter((r) => r.base + LOW * r.s <= H);
    const last = rows[rows.length - 1];
    setFont(ctx, last.weight, last.s);
    last.str = ellipsize(ctx, last.str, last.w);
    panels = panels.filter((p) => p.y < last.base).map((p) => ({ y: p.y, h: Math.min(p.h, H - p.y) }));
    over.add('body');
  }
  const top = start + Math.max(0, (H - page.height) / 2);
  panels.forEach((p) => {
    tile(ctx, x, top + p.y, width, p.h, 24);
    paint(ctx, wash(T));
  });
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  rows.forEach((r) => {
    setFont(ctx, r.weight, r.s);
    ctx.fillStyle = r.weight === 400 ? T.hi : T.ink;
    ctx.fillText(r.str, x + r.x, top + r.base);
    if (r.dot < 0) return;
    circle(ctx, x + r.x - size * 0.7, top + r.base - size * 0.31, size * 0.17);
    paint(ctx, accent(T, r.dot)[0]);
  });
  if (hasLetterSpacing) ctx.letterSpacing = '0px';
  return null;
}

// Article: a link card, with a cover that the title draws for itself (or a photo) above the story.
function article(ctx, m, T, over) {
  heading(ctx, m, T, over);
  const c = { x: M, y: UNDER_HEAD, w: S - M * 2, h: BOTTOM - UNDER_HEAD };
  const H = 330;
  sheet(ctx, T, c.x, c.y, c.w, c.h, 44, 1);
  ctx.save();
  tile(ctx, c.x, c.y, c.w, c.h, 44);
  ctx.clip();
  const photo = drawPhoto(ctx, m, T, rect, c.x, c.y, c.w, H, { figure: false, fill: lin(ctx, c.x, c.y, c.x + c.w, c.y + H, [wash(T), T.blobs[1], T.blobs[2]]) });
  if (!m.photo) {
    const rnd = seeded(cleanText(m.values.headline));
    const colors = accents(T);
    const first = Math.floor(rnd() * colors.length);
    rect(ctx, c.x, c.y, c.w, H);
    ctx.clip();
    for (let i = 0; i < 5; i += 1) {
      const r = 110 + rnd() * 120;
      const x = c.x + 70 + i * 203 + (rnd() - 0.5) * 110;
      const y = c.y + 30 + rnd() * (H - 60);
      const color = colors[(first + i) % colors.length];
      circle(ctx, x, y, r);
      ctx.globalAlpha = 0.82;
      paint(ctx, lin(ctx, x - r, y - r, x + r, y + r, [shade(color, 0.62), shade(color, 0.08)]));
      ctx.globalAlpha = 1;
    }
  }
  ctx.restore();
  drawStickers(ctx, T, m.stickers, m.photo
    ? [[c.x + c.w - 104, c.y + H - 8, 160, 6]]
    : [[S / 2, c.y + 168, 276], [c.x + 200, c.y + 188, 178, -8], [c.x + c.w - 200, c.y + 188, 178, 8]]);
  column(ctx, m, over, { x: c.x + 48, width: c.w - 96, top: c.y + H + 32, bottom: c.y + c.h - 40, at: 'center' }, [
    ['leadin', { ...LEAD, max: 38 }, 0, T.soft],
    ['headline', { ...TITLE, max: 88, lines: 3 }, GAP.lead, T.ink],
    ['body', { ...BODY, lines: 3 }, GAP.text, T.ink],
    ['cta', { ...URL_LINE, chip: wash(T) }, GAP.chip, T.hi],
  ]);
  return photo;
}

// Adventure: a mountain morning with one big number; a photo fills the card, with the text over it.
function adventure(ctx, m, T, over) {
  if (m.photo) {
    heading(ctx, m, T, over);
    const p = { x: M, y: UNDER_HEAD, w: S - M * 2, h: BOTTOM - UNDER_HEAD };
    const shape = new Path2D();
    shape.roundRect(p.x, p.y, p.w, p.h, 44);
    lift(ctx, T, shape, 56, 22, 0.22);
    const photo = drawPhoto(ctx, m, T, (c, ...a) => tile(c, ...a, 44), p.x, p.y, p.w, p.h);
    if (['stat', 'headline', 'body'].some((id) => cleanText(m.values[id]))) {
      const h = 356;
      sheet(ctx, T, M + 24, BOTTOM - 24 - h, p.w - 48, h, 32);
      column(ctx, m, over, { x: M + 64, width: p.w - 128, top: BOTTOM - h, bottom: BOTTOM - 48, at: 'center' }, [
        ['stat', { ...TITLE, max: 124, lines: 1, lh: 1.02 }, 0, T.title || T.ink],
        ['headline', { ...LINK, max: 46, min: 32 }, GAP.lead, T.hi],
        ['body', { ...BODY, lines: 2 }, GAP.text, T.ink],
      ]);
    }
    drawStickers(ctx, T, m.stickers, [[S - M - 118, BOTTOM - 384, 190, 6]]);
    return photo;
  }
  const sky = lin(ctx, 0, 0, 0, 900, [T.blobs[0], shade(T.blobs[0], 0.5), '#FFF6E2', '#FFE7BF']);
  const photo = drawPhoto(ctx, m, T, rect, 0, 0, S, S, { fill: sky, figure: false });
  const [light, deep] = T.fill;
  const glow = ctx.createRadialGradient(812, 520, 0, 812, 520, 420);
  glow.addColorStop(0, 'rgba(255,226,150,0.95)');
  glow.addColorStop(1, 'rgba(255,226,150,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(380, 90, 700, 860);
  circle(ctx, 812, 520, 104);
  paint(ctx, lin(ctx, 0, 416, 0, 624, ['#FFFFFF', '#FFE9A8']));
  // A ridge is a run of peaks; each has a lit side and a shaded side.
  const range = (peaks, base, lit, dim) => peaks.forEach(([x, y, w]) => {
    const foot = [x + w * 0.12, y + (base - y) * 0.45, x - w * 0.06, y + (base - y) * 0.7];
    ctx.beginPath();
    [[x, y], [x - w, base], [x + w, base]].forEach(([px, py]) => ctx.lineTo(px, py));
    ctx.closePath();
    paint(ctx, lin(ctx, 0, y, 0, base, lit));
    ctx.beginPath();
    [[x, y], [foot[0], foot[1]], [foot[2], foot[3]], [x + w * 0.1, base], [x + w, base]].forEach(([px, py]) => ctx.lineTo(px, py));
    ctx.closePath();
    paint(ctx, lin(ctx, 0, y, 0, base, dim));
  });
  const S1 = S + 40;
  range([[150, 640, 330], [960, 620, 360], [640, 690, 300]], 980, [shade(light, 0.72), shade(light, 0.86)], [shade(light, 0.6), shade(light, 0.8)]);
  range([[430, 470, 480]], S1, [shade(light, 0.42), shade(light, 0.72)], [shade(light, 0.16), shade(light, 0.58)]);
  // Snow on the main peak, following its slopes.
  const snow = (pts, colors) => {
    ctx.beginPath();
    pts.forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.closePath();
    paint(ctx, lin(ctx, 0, 470, 0, 690, colors));
  };
  snow([[430, 470], [262, 670], [318, 642], [352, 694], [398, 634], [440, 690], [452, 590]], ['#FFFFFF', '#FFFFFF']);
  snow([[430, 470], [452, 590], [440, 690], [486, 640], [522, 690], [556, 636], [598, 670]], [shade(light, 0.86), shade(light, 0.74)]);
  range([[60, 810, 420], [860, 760, 470]], S1, [shade(light, 0.24), shade(light, 0.52)], [shade(deep, 0.12), shade(light, 0.38)]);
  heading(ctx, m, T, over);
  column(ctx, m, over, { x: M, width: S - M * 2, top: TEXT_TOP, bottom: 440 }, [
    ['stat', { ...TITLE, max: 204, lines: 1, lh: 1 }, 0, T.title || T.ink],
    ['headline', { ...LINK, max: 56, min: 34 }, GAP.lead, T.ink],
  ]);
  const text = fit(ctx, m.values.body, { ...BODY, lines: 3, width: S - M * 2 - 96, balance: true });
  if (text) {
    const h = text.height + 56;
    sheet(ctx, T, M, S - M - h, Math.max(...text.widths) + 96, h, 36);
    drawBlock(ctx, text, M + 48, S - M - h + 28, T.ink);
    if (text.truncated) over.add('body');
  }
  // Beside the caption, or above it when the caption is wide.
  const beside = !text || Math.max(...text.widths) + 96 < 700;
  drawStickers(ctx, T, m.stickers, [[S - M - 108, beside ? BOTTOM - 108 : BOTTOM - text.height - 176, 220]]);
  return photo;
}

// Announcement: poster type, with the first sticker on a disc and the others on its edge.
function announcement(ctx, m, T, over) {
  if (m.stickers.length) rings(ctx, 792, 792, 224);
  heading(ctx, m, T, over);
  column(ctx, m, over, { x: M, width: S - M * 2, top: TEXT_TOP, bottom: 500 }, [
    ['headline', { ...TITLE, max: 138, lines: 2 }, 0, T.ink],
    ['highlight', { ...TITLE, max: 138, lines: 2 }, FLOW, T.title || T.hi],
  ]);
  if (m.stickers.length) {
    disc(ctx, T, 792, 792, 224);
    drawStickers(ctx, T, m.stickers, [[792, 796, 322], [622, 640, 128, -10], [956, 942, 112, 10]]);
  }
  column(ctx, m, over, { x: M, width: 440, top: 540, bottom: BOTTOM, at: 'bottom' }, [
    ['body', { ...BODY, lines: 8 }, 0, T.ink],
    ['cta', { ...URL_LINE, lines: 2, chip: '#FFFFFF' }, GAP.chip, T.hi],
  ]);
  return null;
}

// Congratulations: the person and the praise, side by side.
function congratulations(ctx, m, T, over) {
  const [cx, cy, r] = [310, 678, 246];
  rings(ctx, cx, cy, r);
  heading(ctx, m, T, over);
  column(ctx, m, over, { x: M, width: S - M * 2, top: TEXT_TOP, bottom: 310 }, [['headline', { ...TITLE, max: 150, lines: 1 }, 0, T.title || T.hi]]);
  const photo = persona(ctx, m, T, cx, cy, r);
  const c = { x: 590, y: 340, w: S - M - 590, h: BOTTOM - 340 };
  sheet(ctx, T, c.x, c.y, c.w, c.h);
  column(ctx, m, over, { x: c.x + 40, width: c.w - 80, top: c.y + 40, bottom: c.y + c.h - 40, at: 'center' }, [
    ['name', { ...TITLE, max: 80, min: 38, lines: 3 }, 0, T.ink],
    ['subtitle', { ...LINK, lines: 2, chip: wash(T) }, GAP.chip, T.hi],
    ['message', { ...BODY, lines: 7 }, GAP.text, T.ink],
  ]);
  drawStickers(ctx, T, m.stickers, [[cx + 172, cy + 196, 216, 0], [cx - 178, cy - 178, 138, -10], [cx + 176, cy - 190, 104, 10]]);
  return photo;
}

// Thank you: a letter coming out of its envelope.
function thankYou(ctx, m, T, over) {
  heading(ctx, m, T, over);
  const [light, deep] = T.fill;
  const e = { x: M, y: 690, w: S - M * 2, h: BOTTOM - 690, r: 44 };
  const back = new Path2D();
  back.roundRect(e.x, e.y, e.w, e.h, e.r);
  lift(ctx, T, back, 60, 26, 0.3);
  ctx.fillStyle = lin(ctx, 0, e.y, 0, e.y + e.h, [shade(deep, -0.05), deep]);
  ctx.fill(back);
  const c = { x: 112, y: UNDER_HEAD, w: S - 224, h: 760 };
  sheet(ctx, T, c.x, c.y, c.w, c.h, 36, 1);
  const r = 122;
  const cx = c.x + c.w - r - 48;
  const cy = c.y + r + 48;
  let photo = emptyPhoto(cx - r, cy - r, r * 2, r * 2);
  if (m.photo) {
    photo = persona(ctx, m, T, cx, cy, r);
    drawStickers(ctx, T, m.stickers, [[cx - r * 0.76, cy + r * 0.72, 124, -6]]);
  } else drawStickers(ctx, T, m.stickers, [[cx, cy, 262]]);
  const x = c.x + 48;
  column(ctx, m, over, { x, width: cx - r - x - 30, top: c.y + 48, bottom: c.y + 292, at: 'center' }, [['headline', { ...TITLE, max: 128, lines: 2 }, 0, T.title || T.hi]]);
  column(ctx, m, over, { x, width: c.w - 96, top: c.y + 336, bottom: 738 }, [
    ['name', { ...TITLE, max: 54, min: 36, lines: 1, lh: 1.15 }, 0, T.ink],
    ['message', { ...BODY, lines: 5 }, GAP.text, T.ink],
  ]);
  // The pocket: two side folds, then the bottom fold over them.
  ctx.save();
  ctx.clip(back);
  const flap = (pts, colors) => {
    ctx.save();
    ctx.beginPath();
    pts.forEach(([px, py]) => ctx.lineTo(px, py));
    ctx.closePath();
    shadow(ctx, alpha(T.d, 0.3), 26, -4);
    paint(ctx, lin(ctx, 0, e.y, 0, e.y + e.h, colors));
    ctx.restore();
  };
  const [l, t, q, b] = [e.x, e.y + 40, e.x + e.w, e.y + e.h];
  flap([[l, t], [S / 2 + 20, t + 214], [l, b + 60]], [shade(light, 0.2), light]);
  flap([[q, t], [S / 2 - 20, t + 214], [q, b + 60]], [shade(light, 0.2), light]);
  flap([[l - 20, b + 30], [S / 2 - 34, t + 176], [S / 2 + 34, t + 176], [q + 20, b + 30]], [shade(light, 0.36), shade(light, 0.06)]);
  ctx.restore();
  drawStickers(ctx, T, m.stickers.slice(1), [[S / 2, 900, 132], [S - M - 104, BOTTOM - 78, 128, 8]]);
  return photo;
}

// Birthday: the photo among glossy balloons and confetti.
function birthday(ctx, m, T, over) {
  const colors = accents(T);
  const rnd = seeded('confetti');
  for (let i = 0; i < 74; i += 1) {
    const x = rnd() * S;
    const y = 150 + rnd() * 530;
    const w = 9 + rnd() * 13;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rnd() * TAU);
    if (i % 3) tile(ctx, -w / 2, -w / 4, w, w / 2, 3);
    else circle(ctx, 0, 0, w * 0.36);
    paint(ctx, shade(colors[i % colors.length], 0.12));
    ctx.restore();
  }
  const balloon = (x, y, r, color) => {
    ctx.beginPath();
    ctx.moveTo(x, y + r * 1.24);
    const tail = r * 0.9;
    ctx.bezierCurveTo(x + 18, y + r * 1.24 + tail * 0.35, x - 18, y + r * 1.24 + tail * 0.65, x + 4, y + r * 1.24 + tail);
    ctx.strokeStyle = alpha(T.soft, 0.55);
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.save();
    shadow(ctx, alpha(T.d, 0.26), 40, 18);
    ctx.beginPath();
    ctx.moveTo(x, y - r * 1.08);
    ctx.bezierCurveTo(x + r * 1.18, y - r * 1.08, x + r * 1.1, y + r * 0.5, x + 10, y + r * 1.14);
    ctx.lineTo(x + 20, y + r * 1.26);
    ctx.lineTo(x - 20, y + r * 1.26);
    ctx.lineTo(x - 10, y + r * 1.14);
    ctx.bezierCurveTo(x - r * 1.1, y + r * 0.5, x - r * 1.18, y - r * 1.08, x, y - r * 1.08);
    ctx.closePath();
    const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.45, r * 0.05, x, y, r * 1.35);
    g.addColorStop(0, shade(color, 0.7));
    g.addColorStop(0.4, color);
    g.addColorStop(1, shade(color, -0.2));
    paint(ctx, g);
    ctx.restore();
  };
  const [c1, c2, c3, c4] = colors;
  balloon(158, 312, 110, c3);
  balloon(926, 304, 116, c1);
  balloon(248, 500, 88, c2);
  balloon(838, 508, 84, c4);
  heading(ctx, m, T, over);
  const photo = persona(ctx, m, T, S / 2, 408, 238);
  drawStickers(ctx, T, m.stickers, [[S / 2 + 196, 570, 196], [S / 2 - 196, 582, 164, -6], [S / 2 - 206, 232, 124, -8]]);
  column(ctx, m, over, { x: S / 2, width: S - M * 2, top: 700, bottom: BOTTOM, at: 'center', align: 'center' }, [
    ['headline', { ...TITLE, max: 118, lines: 1 }, 0, T.title || T.ink],
    ['name', { ...TITLE, max: 60, min: 38, lines: 1, lh: 1.15 }, GAP.name, T.ink],
    ['message', { ...BODY, lines: 2, balance: true }, GAP.text, T.soft],
  ]);
  return photo;
}

// Festival greetings: the festival's own objects, large, over a pool of light. A photo takes the centre and they move around it.
function festival(ctx, m, T, over) {
  const cx = S / 2;
  const cy = 388;
  const light = ctx.createRadialGradient(cx, cy, 0, cx, cy, 430);
  [[0, 0.92], [0.45, 0.6], [1, 0]].forEach(([at, a]) => light.addColorStop(at, `rgba(255,255,255,${a})`));
  ctx.fillStyle = light;
  ctx.fillRect(cx - 430, cy - 430, 860, 860);
  heading(ctx, m, T, over);
  const r = 214;
  let photo = emptyPhoto(cx - r, cy - r, r * 2, r * 2);
  if (m.photo) {
    photo = persona(ctx, m, T, cx, cy, r);
    drawStickers(ctx, T, m.stickers, [[cx - 212, cy + 118, 224, -4], [cx + 216, cy + 128, 182, 6], [cx + 204, cy - 146, 124, 10]]);
  } else drawStickers(ctx, T, m.stickers, [[cx, cy, 392], [cx - 334, cy + 26, 226, -8], [cx + 334, cy + 26, 226, 8]]);
  column(ctx, m, over, { x: cx, width: S - M * 2, top: m.photo || m.stickers.length ? 648 : TEXT_TOP, bottom: BOTTOM, at: 'center', align: 'center' }, [
    ['leadin', { ...LEAD, max: 52 }, 0, T.soft],
    ['headline', { ...TITLE, max: 136, min: 42, lines: 2, prefer: 0.74 }, GAP.lead, T.title || T.hi],
    ['body', { ...BODY, lines: 4, balance: true }, GAP.text, T.ink],
  ]);
  return photo;
}

const LAYOUTS = { launch, talk, milestone, tips, thought, longPost, article, adventure, announcement, congratulations, thankYou, birthday, festival };

/**
 * Draws one post.
 * model: { template, values, theme, stickers: Image[], photo: { image, tx } | null, brand: { name, tagline, showLogo }, logo: Image | null }
 * Returns { photo: { box, maxX, maxY, empty } | null in post units, overflow: field ids that were shortened }.
 */
export function renderPost(ctx, scale, model) {
  unit = scale;
  const overflow = new Set();
  const { template, theme } = model;
  ctx.save();
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  backdrop(ctx, theme);
  const photo = LAYOUTS[template.layout](ctx, model, theme, overflow);
  ctx.restore();
  return { photo, overflow };
}
