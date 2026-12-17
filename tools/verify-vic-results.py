"""Check results reconciliation, static delivery, source links and stale clocks."""
import json
import re
from html import unescape
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
from vic_results import ROOT, load, checked_label


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.ids = set()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get('id'):
            assert attrs['id'] not in self.ids, ('Duplicate ID', attrs['id'])
            self.ids.add(attrs['id'])
        for key in ('href', 'src'):
            if attrs.get(key):
                self.links.append(attrs[key])


data = load()
assert data['assembly']['majority'] == data['assembly']['totalSeats'] // 2 + 1
regions = data['council']['declaredRegions']
assert data['council']['officialUpdated'] == data['assembly']['officialUpdated']
assert all(r['source'].startswith(data['sources']['council'] + '/') for r in regions)
assert len({r['source'] for r in regions}) == 8
assert all(urlsplit(url).scheme == 'https' for url in data['sources'].values())
for name in ('index.html', 'states/vic/index.html', 'states/vic/election/index.html'):
    page = (ROOT / name).read_text(encoding='utf-8')
    assert page.count('data-vic-results>') == 1, name
    for party in data['assembly']['parties'] + data['council']['partySeats']:
        assert f'<dt>{party["name"]}</dt><dd>{party["seats"]}</dd>' in page, (name, party)
    assert 'not a live feed' in page and 'Final results' in page and 'ABC projections' not in page and 'counting continues' not in page.lower(), name
    assert data['sources']['council'] in page and data['sources']['assembly'] in page, name
    assert data['assembly']['officialUpdated'] in page, name
    for district in data['assembly'].get('inDoubtDistricts', []):
        assert district in page, (name, district)
    if name != 'index.html':
        a = data['assembly']
        assert sum(bool(v['elected']) for v in a['declaredDistricts']) == a['summaryDeclared']
        if 'outstandingDistricts' in a:
            outstanding = set(a['outstandingDistricts'])
            assert len(outstanding) + a['declared'] == a['totalSeats']
            assert not outstanding.intersection(v['district'] for v in a['declaredDistricts'])
            assert all(n in page for n in outstanding)
        assert '8 of 8 regions declared/final' in page
        for region in regions:
            local = (ROOT / region['page']).read_text(encoding='utf-8')
            for result in (local, page):
                assert region['source'] in result
                assert all(m['name'] in unescape(result) for m in region['members'])
        assert f"{data['assembly']['declared']} of 88 districts declared/final" in page, name
        for district in data['assembly']['declaredDistricts']:
            assert district['source'] in page and (district['elected'] or 'member name awaiting verification') in unescape(page), (name, district)
    if name == 'index.html':
        for stale in ('data-vic-home-card', 'data-vic-early-clock', 'state election is scheduled', 'your place in the next election'):
            assert stale not in page, (name, stale)
    if name.endswith('election/index.html'):
        assert 'data-election-days' not in page and 'data-vic-early-clock' not in page
        assert f'Snapshot checked {checked_label()}.' in page

paths = ['index.html', 'states/vic/index.html', 'states/vic/election/index.html', 'states/vic/map/index.html', 'pages/states.html', 'pages/about.html', 'states/vic/places/state/index.html']
paths += [p.relative_to(ROOT).as_posix() for p in (ROOT / 'states/vic/electorates').rglob('index.html')]
for name in paths:
    page = (ROOT / name).read_text(encoding='utf-8')
    declared = next((item for item in data['assembly']['declaredDistricts'] if item['page'] == name), None)
    if declared:
        if declared.get('recountNote'):
            assert declared['recountSource'] in page and declared['recountNote'] in unescape(page)
        if not declared['elected']:
            assert declared['party'] is None and declared['declarationSource'] in page
        assert (declared['elected'] or 'Declaration completed') in unescape(page) and declared['source'] in page, name
        assert page.count('class="vr-declaration"') == 1, name
        assert f'Result checked {checked_label(declared["checked"])}.' in page, name
    else:
        assert 'class="vr-declaration"' not in page, name
    parser = Links()
    parser.feed(page)
    if '/electorates/' in name or name == 'states/vic/places/state/index.html':
        assert page.count('vic-result-archive:start') == 1
        assert '<h2>Current representation</h2>' not in page
    for link in parser.links:
        url = urlsplit(link)
        if url.scheme or url.netloc:
            continue
        path = ((ROOT / unquote(url.path).lstrip('/')) if url.path.startswith('/') else (ROOT / name).parent / unquote(url.path)) if url.path else ROOT / name
        if path.is_dir():
            path = path / 'index.html'
        assert path.is_file(), (name, link)
        if url.fragment and path.suffix == '.html':
            target = path.read_text(encoding='utf-8')
            assert re.search(r'\bid=["\']' + re.escape(unquote(url.fragment)) + r'["\']', target), (name, link)
print(f'PASS: 88 Assembly and 40 Council seats, source attribution, static results, no expired result clocks, and links/fragments on {len(paths)} affected pages.')
