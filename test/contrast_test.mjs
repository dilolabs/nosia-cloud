import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { launch } from './support/browser.mjs';

const linear = Array.from({ length: 256 }, (_, n) => {
  const c = n / 255;
  return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
});

function luminance(rgb, i = 0) {
  return .2126 * linear[rgb[i]] + .7152 * linear[rgb[i + 1]] + .0722 * linear[rgb[i + 2]];
}

async function ink() {
  const background = getComputedStyle(document.body).backgroundImage;
  const url = background.match(/url\("([^"]+night\.webp)"\)/)?.[1];
  if (!url) throw new Error('Photo de nuit absente du fond');
  const photo = new Image();
  photo.src = url;
  await Promise.all([photo.decode(), document.fonts.ready]);

  function box(kind, text, color, rect, margin = 0) {
    if (!color.startsWith('rgb(')) throw new Error(`Couleur non opaque ou hors sRGB : ${color}`);
    const rgb = color.match(/\d+/g).map(Number);
    return { kind, text, rgb, left: rect.left - margin, right: rect.right + margin,
      top: rect.top - margin, bottom: rect.bottom + margin };
  }

  const lines = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent.trim();
    if (!text || node.parentElement.closest('script,style')) continue;
    const style = getComputedStyle(node.parentElement);
    const size = parseFloat(style.fontSize);
    const large = size >= 24 || (size >= 18.67 && Number(style.fontWeight) >= 700);
    range.selectNodeContents(node);
    for (const rect of range.getClientRects()) {
      if (rect.width && rect.height && rect.bottom > 0) {
        lines.push(box(large ? 'grand' : 'texte', text, style.color, rect));
      }
    }
  }

  const controls = [];
  for (const link of document.links) {
    link.focus({ preventScroll: true });
    const style = getComputedStyle(link);
    const rect = link.getBoundingClientRect();
    if (style.outlineStyle !== 'solid') throw new Error(`Focus invisible : ${link.href}`);
    const margin = parseFloat(style.outlineOffset) + parseFloat(style.outlineWidth) + 1;
    controls.push(box('focus', link.textContent.trim(), style.outlineColor, rect, margin));
    if (link.matches('.calendar')) {
      controls.push(box('bouton', link.textContent.trim(), style.backgroundColor, rect, 1));
    }
    link.blur();
  }

  const sheet = document.createElement('style');
  sheet.textContent = 'body,body *{color:transparent!important;text-shadow:none!important} img{visibility:hidden}';
  document.head.append(sheet);
  return { lines, controls, height: document.documentElement.scrollHeight };
}

function measure(file, width, height, boxes) {
  const pixels = execFileSync('magick', [file, '-alpha', 'off', '-depth', '8', 'rgb:-'],
    { maxBuffer: 32 * 1024 * 1024 });
  assert.equal(pixels.length, 3 * width * height, file);
  return boxes.map(box => {
    const fg = luminance(box.rgb);
    let worst = Infinity;
    for (let y = Math.max(0, Math.floor(box.top)); y < Math.min(height, box.bottom); y++) {
      for (let x = Math.max(0, Math.floor(box.left)); x < Math.min(width, box.right); x++) {
        const bg = luminance(pixels, 3 * (y * width + x));
        worst = Math.min(worst, (Math.max(fg, bg) + .05) / (Math.min(fg, bg) + .05));
      }
    }
    assert.ok(Number.isFinite(worst), `${file} hors capture : ${box.text}`);
    return { kind: box.kind, text: box.text, ratio: worst };
  });
}

test('contraste sur la photographie, le bouton et les contours de focus', async () => {
  const browser = await launch();
  const minima = {};
  const failures = [];
  try {
    const p = await browser.page();
    // CDP masque la barre de défilement lors de la capture : garder la même largeur de ligne.
    await p.cdp.send('Emulation.setScrollbarsHidden', { hidden: true });
    await p.media(false, true);
    for (const path of ['/', '/index-en.html', '/404.html']) {
      for (const [w, h] of [[320, 640], [375, 812], [390, 844], [667, 375], [768, 1024], [1024, 768], [1440, 900]]) {
        await p.resize(w, h);
        await p.go(path);
        const label = `${path.slice(1) || 'fr'}-${w}x${h}`;
        const { lines, controls, height } = await p.evaluate(`(${ink.toString()})()`);
        assert.ok(lines.length >= 4 && controls.some(b => b.kind === 'bouton'), label);
        const textRatios = measure(await p.shot(label), w, height, lines);
        // Mesure prudente sur toute la boîte et ses abords, même aux coins arrondis.
        await p.evaluate(`document.querySelector('.calendar').style.cssText = 'background:none;box-shadow:none'`);
        const controlRatios = measure(await p.shot(`${label}-fond`), w, height, controls);
        for (const { kind, text, ratio } of [...textRatios, ...controlRatios]) {
          minima[kind] = Math.min(minima[kind] ?? Infinity, ratio);
          if (ratio < (kind === 'texte' ? 4.5 : 3)) {
            failures.push(`${label} ${kind} « ${text} » : ${ratio.toFixed(3)}:1`);
          }
        }
      }
    }
    console.log(browser.captures, minima);
    assert.equal(failures.length, 0, failures.join('\n'));
  } finally { await browser.close(); }
});
