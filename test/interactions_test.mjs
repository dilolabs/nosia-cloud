import test from 'node:test';
import assert from 'node:assert/strict';
import { launch } from './support/browser.mjs';

test('clavier, calendrier et navigation native', async () => {
  const browser = await launch();
  try {
    const p = await browser.page({ width: 375, height: 667 });
    for (const [url, other, lang] of [['/', '/index-en.html', 'fr'], ['/index-en.html', '/', 'en']]) {
      await p.go(url);
      await p.key('Tab');
      assert.equal(await p.evaluate('document.activeElement.hash'), '#main-content');
      await p.key('Enter');
      await p.until('document.activeElement.id === "main-content"');
      await p.key('Tab');
      assert.equal(await p.evaluate('document.activeElement.pathname'), `/launch-${lang}.ics`);
      assert.equal(await p.evaluate('getComputedStyle(document.activeElement).outlineStyle'), 'solid');
      const file = await p.evaluate(`fetch(document.activeElement.href).then(async response =>
        [response.status, response.headers.get('Content-Type'), (await response.text()).includes('BEGIN:VEVENT')])`);
      assert.deepEqual(file, [200, 'text/calendar; charset=utf-8', true]);
      await p.click('nav a');
      await p.until(`location.pathname === ${JSON.stringify(other)}`);
    }
    assert.deepEqual(p.errors, []);
  } finally { await browser.close(); }
});

test('l’affiche et la 404 restent utiles sans scripts, photo ou fontes', async () => {
  const browser = await launch();
  try {
    const p = await browser.page({ width: 320, javascript: false,
      blocked: ['*/assets/fonts/*', '*/assets/images/night.webp'] });
    for (const url of ['/', '/index-en.html', '/404.html']) {
      await p.go(url);
      assert.equal(await p.evaluate('getComputedStyle(document.body).backgroundColor'), 'rgb(5, 14, 29)');
      assert.ok(await p.evaluate('document.querySelector("main a").getBoundingClientRect().height >= 44'));
      assert.ok(await p.evaluate('document.documentElement.scrollWidth <= document.documentElement.clientWidth'));
      await p.shot(`fallback-${url.slice(1) || 'fr'}`);
    }
    await p.click('a[lang="en"]');
    await p.until('location.pathname === "/index-en.html"');
    await p.click('nav a');
    await p.until('location.pathname === "/"');
    console.log(browser.captures);
  } finally { await browser.close(); }
});
