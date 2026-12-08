from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote

root=Path(__file__).parent
class Page(HTMLParser):
    def __init__(self,text):
        super().__init__(); self.ids=[]; self.links=[]; self.headings=0; self.feed(text)
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if 'id' in a:self.ids.append(a['id'])
        if tag=='h1':self.headings+=1
        for key in ('src','href'):
            if key in a:self.links.append(a[key])

pages={p.name:Page(p.read_text(encoding='utf-8-sig')) for p in root.glob('*.html') if p.name in ('index.html','offices.html','sales.html','political-money.html','people.html','sources.html','mobile-offices.html','event-gear.html')}
for name,page in pages.items():
    assert len(page.ids)==len(set(page.ids)),f'Duplicate ID in {name}'
    assert page.headings==1,f'Expected one main heading in {name}'
    for link in page.links:
        u=urlsplit(link)
        if u.scheme or u.netloc:continue
        target=unquote(u.path) or name
        assert (root/target).exists(),f'Missing local target: {name} -> {target}'
        if u.fragment and target in pages:assert u.fragment in pages[target].ids,f'Missing anchor: {name} -> {link}'
assert len(pages)==8
print('PASS: eight pages, unique IDs, headings, local resources and cross-page links.')

for path in root.rglob('*'):
    if path.suffix in ('.html','.mjs','.js','.md'):
        text=path.read_text(encoding='utf-8-sig')
        assert not any(mark in text for mark in ('\u2014','&mdash;','&#8212;','&#x2014;')),f'Em dash in {path.name}'
print('PASS: no em dashes in shipped copy or shared navigation.')
