import json
import unittest
from landing_page_test import EXPECTED, Page, SITE_DIR


class MetadataTest(unittest.TestCase):
    def test_preview(self):
        for lang, spec in EXPECTED.items():
            with self.subTest(lang=lang):
                page = Page(SITE_DIR / spec['file'])
                url = 'https://nosia.cloud/' + ('' if lang == 'fr' else spec['file'])
                title = page.one('title').text
                desc = page.one('meta', name='description').attrs['content']
                for value in (title, desc):
                    self.assertIn('Nosia Cloud', value)
                    self.assertIn(spec['date'], value)
                    self.assertNotRegex(value, r'(?i)locaux|premises|PME|SMEs')
                for term in ('France', spec['country'], 'Scaleway', 'Infomaniak'):
                    self.assertIn(term, desc)
                self.assertEqual(page.one('link', rel='canonical').attrs['href'], url)
                self.assertEqual({e.attrs['hreflang'] for e in page.find('link', rel='alternate')},
                                 {'fr', 'en', 'x-default'})
                for key, prefix in [('property', 'og:'), ('name', 'twitter:')]:
                    for field, value in [('title', title), ('description', desc),
                                         ('image', 'https://nosia.cloud/assets/images/launch.jpg')]:
                        self.assertEqual(page.one('meta', **{key: prefix+field}).attrs['content'], value)
                data = json.loads(page.one('script', type='application/ld+json').text)
                self.assertEqual((data['description'], data['inLanguage'], data['url']), (desc, lang, url))
                self.assertFalse(any('fonts.googleapis' in n.attrs.get('href', '') for n in page.nodes))
                self.assertFalse(any('/assets/js/' in n.attrs.get('src', '') for n in page.nodes))

    def test_assets_and_recovery(self):
        page = Page(SITE_DIR / '404.html')
        self.assertIn('404', page.one('h1').text)
        for path in ('/index-en.html', '/'):
            self.assertTrue(page.one('a', href=path).text)
        for path in ('images/night.webp', 'images/launch.jpg', 'images/nosia-logo.png',
                     'fonts/dm-sans.woff2', 'fonts/instrument.woff2', 'fonts/instrument-italic.woff2'):
            self.assertGreater((SITE_DIR / 'assets' / path).stat().st_size, 1000)
        for name in ('docs', 'test', 'design-system', '.superpowers'):
            self.assertFalse((SITE_DIR / name).exists())
