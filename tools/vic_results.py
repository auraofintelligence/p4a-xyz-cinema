"""Shared, static results presentation from the dated Victorian event record."""
import json
from collections import Counter
from datetime import date
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def load():
    data = json.loads((ROOT / 'content/elections/vic-2026-results.json').read_text(encoding='utf-8'))
    assembly = data['assembly']
    assert sum(p['seats'] for p in assembly['parties']) + assembly['inDoubt'] == assembly['totalSeats']
    assert all(isinstance(p['seats'], int) and p['seats'] >= 0 for p in assembly['parties'])
    assert 0 <= assembly['declared'] <= assembly['totalSeats']
    assert 0 <= data['council']['regionsDeclared'] <= data['council']['totalRegions']
    districts = assembly.get('declaredDistricts', [])
    assert len(districts) == assembly['declared']
    assert len({item['page'] for item in districts}) == len(districts)
    for item in districts:
        assert (ROOT / item['page']).is_file()
        assert date.fromisoformat(item['declaredOn']) <= date.fromisoformat(item['checked']) <= date.fromisoformat(data['checked'])
    if 'inDoubtDistricts' in assembly:
        assert len(set(assembly['inDoubtDistricts'])) == assembly['inDoubt']
        assert not ({item['district'] for item in districts} & set(assembly['inDoubtDistricts']))
    return data


def checked_label(value=None):
    checked = date.fromisoformat(value or load()['checked'])
    return f'{checked.day} {checked:%B %Y}'


def district_declaration(page):
    for item in load()['assembly'].get('declaredDistricts', []):
        if item['page'] == page:
            recount = (f'<a href="{escape(item["recountSource"], quote=True)}">{escape(item["recountNote"])}</a> '
                       if item.get('recountNote') else '')
            if not item['elected']:
                return (f'<p class="vr-declaration"><strong>Declaration completed {checked_label(item["declaredOn"])}.</strong> '
                        f'<a href="{item["declarationSource"]}">VEC declaration schedule</a>. '
                        f'The <a href="{item["source"]}">district results</a> available at this check did not yet name the elected member. '
                        f'{recount}Result checked {checked_label(item["checked"])}. Earlier representation below remains an archive.</p>')
            declared = date.fromisoformat(item['declaredOn'])
            return (f'<p class="vr-declaration"><strong>2026 declared result: {escape(item["elected"])} '
                    f'({escape(item["party"])}).</strong> Declared {declared.day} {declared:%B %Y}. '
                    f'<a href="{escape(item["source"], quote=True)}">Official VEC district result</a>. '
                    f'{recount}Result checked {checked_label(item["checked"])}. Earlier representation below remains an archive.</p>')
    return ''


def results_html(compact=False):
    data = load()
    a, c, sources = data['assembly'], data['council'], data['sources']
    rows = a['parties'] + [{'name': 'In doubt', 'seats': a['inDoubt'], 'key': 'doubt'}]
    bars = ''.join(f'<span class="vr-{p["key"]}" style="flex-grow:{p["seats"]}"></span>' for p in rows if p['seats'])
    cards = ''.join(f'<div class="vr-seat vr-{p["key"]}"><dt>{escape(p["name"])}</dt><dd>{p["seats"]}</dd></div>' for p in rows)
    declarations = ''.join(
        f'<li><a href="{escape(item["source"], quote=True)}">{escape(item["district"])}</a>: '
        + (f'{escape(item["elected"])} ({escape(item["party"])})' if item['elected'] else 'member name awaiting verification')
        + f', declared {escape(item["declaredOn"])}.</li>'
        for item in a.get('declaredDistricts', [])
    )
    declaration_list = ('<details><summary>Declared district results</summary><ul>' + declarations + '</ul>'
                        f'<p><a href="{sources["declarations"]}">VEC completed declarations and schedule</a></p></details>') if declarations else ''
    in_doubt = ('<p>Still in doubt in ABC projections: ' + escape(', '.join(a['inDoubtDistricts'])) + '.</p>') if a.get('inDoubtDistricts') else ''
    schedule = (f'<a href="{sources["declarations"]}">VEC completed declarations</a>')
    lag = (f'<p>The VEC district summary dated {escape(a["officialUpdated"])} lists {a["summaryDeclared"]} declarations. '
           f'The newer schedule includes {a["declared"] - a["summaryDeclared"]} more districts. We will add elected members as the VEC publishes their names.</p>'
           if a.get('summaryDeclared', a['declared']) < a['declared'] else '')
    known = Counter(item['party'] for item in a['declaredDistricts'] if item['elected'])
    verified = ', '.join(f'{escape(party)} {seats}' for party, seats in known.most_common())
    outstanding = a.get('outstandingDistricts', [])
    remaining = ('<p>Awaiting declaration: ' + escape(' and '.join(outstanding)) + '.</p>') if outstanding else ''
    detail = '' if compact else (
        '<div class="vr-official"><article><h3>Official lower-house count</h3>'
        f'<p><strong>{a["declared"]} of {a["totalSeats"]} districts declared/final</strong> on the {schedule} list as checked {checked_label()}.</p>{remaining}{lag}'
        f'<p><strong>VEC results for {sum(known.values())} named members</strong> · {verified}.</p>'
        f'<p><a href="{sources["assembly"]}">VEC district results</a></p>' + declaration_list + '</article>'
        '<article><h3>Upper house: counting continues</h3>'
        f'<p><strong>{c["regionsCounting"]} regions counting · {c["regionsDeclared"]} declared/final.</strong> The 40 Council seats are separate from the Assembly tally. Final party seat totals are not yet verified here.</p>'
        f'<p><a href="{sources["council"]}">VEC region results</a></p></article></div>'
        f'<p>Official count snapshots: Assembly {escape(a["officialUpdated"])}; Council {escape(c["officialUpdated"])}.</p>'
        f'<p><a href="{sources["appointment"]}">Premier appointment: Government Gazette, 30 November</a> · <a href="{sources["premier"]}">Parliament: Jess Wilson</a></p>'
    )
    return (
        '<div class="vic-results" data-vic-results>'
        '<p class="vr-kicker">Lower house · 88 seats · 45 for a majority</p>'
        '<h3>Coalition majority</h3>'
        '<p>Jess Wilson was appointed Premier on 30 November. Counting continues.</p>'
        '<div class="vr-bar" aria-hidden="true">' + bars + '</div>'
        '<dl class="vr-seats" aria-label="ABC projected lower-house seats">' + cards + '</dl>'
        f'<p class="vr-date"><strong>ABC projections</strong> · {a["percentCounted"]}% counted · {escape(a["sourceUpdated"])}.</p>'
        '<p class="vr-note">Dated snapshot, not a live feed. Projected seats are not official declarations.</p>'
        f'<p><a href="{sources["abc"]}">Latest ABC tally</a> · <a href="{sources["assembly"]}">Official VEC results</a></p>'
        + (f'<p>ABC has projected all 88 seats. The {schedule} list covers {a["declared"]} districts.</p>' if compact and not a['inDoubt'] else '')
        + in_doubt + detail + '</div>'
    )


def archive_notice():
    return ('<aside class="vic-results vr-archive" aria-label="Election results and archive status">'
            '<h2>2026 results and the next Parliament</h2><p>Voting ended on 28 November. '
            '<a href="../election/index.html#results">View the seat tally and counting status</a>. '
            'The state-member lists, party colours and chamber seating below are the <strong>pre-election snapshot checked 2 October 2026</strong>, '
            'not the 2026 winners or a verified new parliamentary roster. Candidate announcements are retained as campaign history. '
            '<a href="https://www.parliament.vic.gov.au/election">Parliament is updating member records progressively</a>. '
            'Council records retain their separate dates.</p></aside>')


def national_archive_body(page, body):
    """Keep existing individual records explicitly historical until roster review."""
    if not (page.startswith('states/vic/electorates/') or page == 'states/vic/places/state/index.html'):
        return body
    import posixpath
    import re
    target = posixpath.relpath('states/vic/election/index.html', posixpath.dirname(page)) + '#results'
    notice = ('<!-- vic-result-archive:start --><aside class="civic-section" aria-label="2026 election update">'
              '<h2>2026 election: results and archive status</h2><p>Voting ended on 28 November. '
              f'<a href="{target}">See the dated seat tally and official counting status</a>. '
              'The state-member records on this page are retained pre-election records with their original check dates; '
              'they are not a verified roster of the new Parliament. Earlier contestants and results remain historical. '
              'Follow the official sources for subsequent declarations and appointments.</p>'
              + district_declaration(page) + '</aside><!-- vic-result-archive:end -->')
    body = re.sub(r'<!-- vic-result-archive:start -->.*?<!-- vic-result-archive:end -->', '', body, flags=re.S)
    body = body.replace('<h2>Current representation</h2>', '<h2>Pre-election representation archive</h2>')
    body = body.replace('Find the boundaries, current representation, previous election contestants', 'Find the boundaries, dated pre-election representation, previous election contestants')
    return notice + body
