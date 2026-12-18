from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urljoin,urlsplit
from xml.etree import ElementTree as ET
from collections import Counter
from json import loads
root=Path(__file__).resolve().parent/'docs'
class Check(HTMLParser):
 def __init__(self):super().__init__();self.ids=[];self.links=[]
 def handle_starttag(self,tag,attrs):
  d=dict(attrs)
  if 'id' in d:self.ids.append(d['id'])
  if tag in ['img','a','link']:self.links.extend(d[key] for key in ['href','src'] if key in d and not urlsplit(d[key]).scheme)
pages={}
for f in root.rglob('*.html'):
 page=Check();page.feed(f.read_text('utf8'));pages[f]=page
 assert len(page.ids)==len(set(page.ids))
assert len(pages)==len(list(ET.parse(root/'sitemap.xml').getroot()))==14
for f,p in pages.items():
 for u in p.links:
  dest=urlsplit(urljoin(f.as_uri(),u))
  file=Path(dest.path)
  if file.is_dir(): file=file/'index.html'
  assert file.is_file(),(f,u)
  if dest.fragment:assert dest.fragment in pages[file].ids,(f,u)
print('Verified',len(pages),'pages and',sum(len(p.links) for p in pages.values()),'local references')
