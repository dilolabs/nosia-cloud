import test from 'node:test';
import assert from 'node:assert/strict';
import { launch } from './support/browser.mjs';

const recordMotion = `
  window.motion = [];
  for (const type of ['animationstart', 'animationiteration', 'animationcancel', 'animationend']) {
    document.addEventListener(type, event => {
      motion.push({ type, name: event.animationName, seconds: event.elapsedTime });
    });
  }
`;

async function check(p, name) {
  await p.evaluate('document.fonts.ready.then(() => true)');
  const state = await p.evaluate(`({
    fits: document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    small: [...document.links].filter(a => {
      const { width, height } = a.getBoundingClientRect();
      return width < 44 || height < 44;
    }).map(a => a.href),
    color: getComputedStyle(document.body).backgroundColor,
    photo: getComputedStyle(document.body).backgroundImage.includes('night.webp')
  })`);
  assert.deepEqual(state, { fits: true, small: [], color: 'rgb(5, 14, 29)', photo: true }, name);
  assert.deepEqual(p.errors, []);
  await p.shot(name);
}

test('tailles, anciennes préférences et mouvement réduit', async () => {
  const browser = await launch();
  try {
    const p = await browser.page({ init: `${recordMotion} localStorage.setItem('nosia-theme','light')` });
    await p.media(false, true);
    for (const url of ['/', '/index-en.html', '/404.html']) {
      await p.go(url);
      const lang = url.slice(1) || 'fr';
      for (const dark of [false, true]) {
        await p.media(dark, true);
        assert.equal(await p.evaluate('document.getAnimations().length'), 0);
        for (const [w, h] of [[320, 640], [375, 812], [390, 844], [667, 375], [768, 1024], [1024, 768], [1440, 900]]) {
          await p.resize(w, h);
          await check(p, `${lang}-${dark ? 'dark' : 'light'}-${w}`);
          if (url !== '/404.html') {
            assert.ok(await p.evaluate('document.querySelector(".calendar").getBoundingClientRect().bottom <= innerHeight'),
              `${lang} ${w}×${h} : calendrier hors écran`);
          }
        }
        assert.deepEqual(await p.evaluate('motion'), []);
      }
    }
    console.log(browser.captures);
  } finally { await browser.close(); }
});

test('un seul passage de l’étoile à l’arrivée', async () => {
  const browser = await launch();
  try {
    const p = await browser.page({ init: recordMotion });
    await p.go('/');
    await p.until('motion.some(event => event.type === "animationend")');
    const motion = await p.evaluate('motion');
    assert.deepEqual(motion.map(event => event.type), ['animationstart', 'animationend']);
    assert.equal(motion[1].name, 'shooting-star');
    assert.ok(motion[1].seconds > 0 && motion[1].seconds < 3);
    assert.equal(await p.evaluate('document.getAnimations().length'), 0);
  } finally { await browser.close(); }
});

test('zoom réel de 200 %', async () => {
  const browser = await launch();
  try {
    const p = await browser.page({ width: 1440, height: 900 });
    const loaded = p.cdp.once('Page.loadEventFired');
    await p.cdp.send('Page.navigate', { url: 'chrome://settings/appearance' });
    await loaded;
    await p.evaluate('chrome.settingsPrivate.setDefaultZoom(2)');
    await p.until('new Promise(resolve => chrome.settingsPrivate.getDefaultZoom(v => resolve(v === 2)))');
    for (const path of ['/', '/index-en.html', '/404.html']) {
      await p.go(path);
      assert.equal(await p.evaluate('innerWidth'), 720);
      await check(p, `zoom-${path.slice(1) || 'fr'}`);
    }
    console.log(browser.captures);
  } finally { await browser.close(); }
});
