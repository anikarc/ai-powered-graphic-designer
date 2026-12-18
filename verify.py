"""Repeatable static checks for the two distribution files, using the standard library."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
import shutil
import subprocess

BASE = Path(__file__).resolve().parent
LINKS = ['https://anikarc.com/', 'https://www.facebook.com/anikarc',
         'https://www.linkedin.com/in/anikr311', 'https://www.youtube.com/@anikr311']


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.refs = []
        self.tags = Counter()
        self.urls = []
        self.fields = []

    def handle_starttag(self, tag, attributes):
        a = dict(attributes)
        if 'id' in a:
            self.ids.append(a['id'])
        if tag == 'label' and 'for' in a:
            self.fields.append(a['for'])
        if tag == 'a':
            href = a.get('href', '')
            if not href and a.get('id') in ('save-art', 'open-png'):
                pass  # The browser assigns these blob URLs when the poster is ready.
            elif href.startswith('#'):
                self.refs.append(href[1:])
            else:
                self.urls.append(href)
        if tag in ('img', 'script', 'iframe'):
            assert a.get('src', 'data:').startswith('data:'), tag
        self.tags.update(a.get('class','').split())


def verify(name):
    src = (BASE/name).read_text(encoding='utf-8')
    page = Page()
    page.feed(src)
    assert '%%' not in src and 'INSERT_LAB' not in src
    assert len(page.ids) == len(set(page.ids)), 'duplicate id'
    assert {'save-art','open-png','image-options','print-art','eventDay','eventTitle','when','place','variant','art-editor','name-first','play-art','show-search','menu'} <= set(page.ids)
    assert src.count('data:font/woff2;base64,') == 4
    assert all(name in src for name in ('Noto Serif Bengali','DM Serif','Tiro Bangla','Shurjo Local','Figtree'))
    assert '/* ART_SOURCES */' not in src and 'width="1080" height="1080"' in src
    assert 'AI-First Brand &amp; Motion Designer' in src
    assert all(src.count(label)==72 for label in ('<b>Why it matters</b>','<b>Try it</b>','<b>Your output</b>','<b>Quick check</b>'))
    assert not set(page.refs + page.fields).difference(page.ids), 'broken reference'
    assert all(page.urls.count(url) == (3 if "facebook" in url else 2) for url in LINKS)
    assert all(url.startswith('https://') for url in page.urls)
    for k,n in {'week':12,'task':72,'lesson-explain':72,'lesson-practice':72,
                'lesson-output':72,'lesson-check':72,'mentor':73,'project':11,
                'prompt':12,'studio-prompt':5,'slot':6,'byline':2,'node-art':12,'chapter-art':12,'wordmark':1,'slot-art':6}.items():
        assert page.tags[k] == n, (k, page.tags[k])
    for week in range(1,13):
        for day in range(1,7):
            assert f'lesson-w{week:02d}-d{day}' in page.ids
    if shutil.which('node'):
        js = src.split('<script>',1)[1].split('</script>',1)[0]
        subprocess.run(['node','--check','-'],input=js.encode(),check=True)
    print(name, len(page.ids), 'unique IDs,', len(page.refs), 'anchors OK')
    return src


if __name__ == '__main__':
    book = verify('index.html')
    studio = verify('portfolio-studio.html')
    assert 'data-initial-view="studio"' in studio
    assert book == studio.replace(' data-initial-view="studio"', '', 1)
    assert len(list((BASE/'projects').glob('P*.md'))) == 11
    assert len(list((BASE/'prompts').glob('P*.md'))) == 12
    print('All distribution checks passed.')
