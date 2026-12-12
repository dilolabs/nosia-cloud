from html.parser import HTMLParser
from pathlib import Path
import os
import re
import unittest

SITE_DIR = Path(os.environ.get("SITE_DIR", "/tmp/opencode/nosia-24-site"))

EXPECTED = {
    'fr': dict(file='index.html', title='Vos documents prennent la parole.',
               cta='Ajouter à l’agenda', other='/index-en.html', country='Suisse',
               date='24 décembre 2026', source='Compte rendu de réunion · p. 1'),
    'en': dict(file='index-en.html', title='Your documents have a voice.',
               cta='Add to calendar', other='/', country='Switzerland',
               date='24 December 2026', source='Meeting minutes · p. 1')
}

class Element:
    def __init__(self, tag, attrs):
        self.tag = tag
        self.attrs = dict(attrs)
        self.ancestors = ()
        self.parts = []

    @property
    def text(self):
        return re.sub(r'\s+', ' ', ''.join(self.parts)).strip()

class Page(HTMLParser):
    VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
            'link', 'meta', 'param', 'source', 'track', 'wbr'}

    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.nodes = []
        self.stack = []
        self.feed(path.read_text(encoding='utf-8'))
        self.close()

    def handle_starttag(self, tag, attrs):
        node = Element(tag, attrs)
        node.ancestors = tuple(parent.tag for parent in self.stack)
        self.nodes.append(node)
        if tag not in self.VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        self.handle_endtag(tag)

    def handle_endtag(self, tag):
        for index in range(len(self.stack) - 1, -1, -1):
            if self.stack[index].tag == tag:
                del self.stack[index:]
                break

    def handle_data(self, data):
        for node in self.stack:
            node.parts.append(data)

    def find(self, tag, **attrs):
        return [node for node in self.nodes if node.tag == tag
                and all(node.attrs.get(key) == value for key, value in attrs.items())]

    def one(self, tag, **attrs):
        nodes = self.find(tag, **attrs)
        if len(nodes) != 1:
            raise AssertionError(f'{tag} {attrs}: attendu 1 élément, trouvé {len(nodes)}')
        return nodes[0]

class LandingPageTest(unittest.TestCase):
    def test_teaser(self):
        for lang, spec in EXPECTED.items():
            with self.subTest(lang=lang):
                page = Page(SITE_DIR / spec['file'])
                self.assertEqual(page.one('html').attrs['lang'], lang)
                self.assertEqual(page.one('h1').text, spec['title'])
                self.assertIn('Nosia Cloud', page.one('main').text)
                launch = page.one('time')
                self.assertEqual(launch.text, '24.12')
                self.assertEqual(launch.attrs['datetime'], '2026-12-24')
                self.assertEqual(launch.attrs['aria-label'], spec['date'])
                self.assertEqual(page.one('cite').text, spec['source'])
                self.assertIn('?', page.one('figure').text)
                cta = page.one('a', href=f'/launch-{lang}.ics')
                self.assertEqual(cta.text, spec['cta'])
                self.assertIn('main', cta.ancestors)
                self.assertTrue((SITE_DIR / cta.attrs['href'][1:]).is_file())
                self.assertEqual([x.text for x in page.find('li')],
                                 ['France Scaleway', spec['country'] + ' Infomaniak'])
                self.assertIn('nosia.cloud', page.one('footer').text)
                self.assertFalse(page.find('form') or page.find('select') or page.find('details'))
                self.assertNotRegex(page.one('body').text,
                    r'(?i)GB10|on.premises|dans vos locaux|sur site|OpenAI|MCP|déploiement|[€$]')
                self.assertFalse(any(x.attrs['href'].startswith('mailto:') for x in page.find('a')))

    def test_navigation(self):
        for lang, spec in EXPECTED.items():
            with self.subTest(lang=lang):
                page = Page(SITE_DIR / spec['file'])
                self.assertEqual(page.one('main', id='main-content').attrs['tabindex'], '-1')
                page.one('a', href='#main-content')
                self.assertNotIn('main', page.one('footer').ancestors)
                current = page.one('span', **{'aria-current': 'page'})
                self.assertIn('nav', current.ancestors)
                self.assertEqual(current.text, lang.upper())
                self.assertNotIn('aria-label', current.attrs)
                self.assertEqual(current.attrs.get('lang'), lang)
                other = 'en' if lang == 'fr' else 'fr'
                link = page.one('a', href=spec['other'])
                self.assertEqual(link.attrs['hreflang'], other)
                self.assertEqual(link.attrs['lang'], other)
                self.assertEqual(link.text, other.upper())
                self.assertIn('Dilolabs', page.one('a', href='https://dilolabs.fr/').text)
                self.assertTrue(page.one('img').attrs['alt'])
                for icon in page.find('svg'):
                    self.assertEqual(icon.attrs['aria-hidden'], 'true')
                    self.assertEqual(icon.attrs['focusable'], 'false')
