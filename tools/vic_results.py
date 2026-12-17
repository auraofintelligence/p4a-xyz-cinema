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
    council = data['council']
    regions = council['declaredRegions']
    assert data['phase'] == 'final' and assembly['declared'] == 88 and not assembly['inDoubt']
    assert len({r['page'] for r in regions}) == len(regions) == council['regionsDeclared'] == 8
    assert not council['regionsCounting'] and all(len(r['members']) == 5 for r in regions)
    members = [m for r in regions for m in r['members']]
    assert len({m['name'] for m in members}) == council['totalSeats'] == 40
    assert all(i['elected'] for i in districts)
    for records, rows in ((districts, assembly['parties']), (members, council['partySeats'])):
        labels = {'The Nationals': 'Nationals', 'The Greens': 'Greens',
                  'Australian Labor Party': 'Labor', 'One Nation Victoria': 'One Nation'}
        assert Counter(labels.get(i['party'], i['party']) for i in records) == {p['name']: p['seats'] for p in rows}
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


def region_members(region):
    return ', '.join(f'{escape(m["name"])} ({escape(m["party"])})' for m in region['members'])


def region_declaration(page):
    if '/regions/' in page:
        for region in load()['council']['declaredRegions']:
            if region['page'] == page:
                return (f'<p><strong>2026 elected members</strong> · {region_members(region)}. '
                        f'<a href="{region["source"]}">VEC region result</a> checked {checked_label(region["checked"])}.</p>')
    return ''


def seats(label, rows):
    bars = ''.join(f'<span class="vr-{p["key"]}" style="flex-grow:{p["seats"]}"></span>' for p in rows)
    cards = ''.join(f'<div class="vr-seat vr-{p["key"]}"><dt>{escape(p["name"])}</dt><dd>{p["seats"]}</dd></div>' for p in rows)
    return (f'<p class="vr-kicker">{label}</p><div class="vr-bar" aria-hidden="true">{bars}</div>'
            f'<dl class="vr-seats" style="grid-template-columns:repeat(auto-fit,minmax(min(90px,100%),1fr))" aria-label="{label}">{cards}</dl>')


def results_html(compact=False):
    data = load()
    a, c, sources = data['assembly'], data['council'], data['sources']
    detail = ''
    if not compact:
        districts = ''.join(
            f'<li><a href="{i["source"]}">{escape(i["district"])}</a>: {escape(i["elected"])} '
            f'({escape(i["party"])}), declared {checked_label(i["declaredOn"])}.</li>'
            for i in a['declaredDistricts'])
        regions = ''.join(f'<li><a href="{i["source"]}">{escape(i["region"])}</a>: {region_members(i)}.</li>'
                          for i in c['declaredRegions'])
        detail = (
            '<p>The VEC lists ten Liberal winners and six joint ticket winners in its Council summary. '
            'The totals above use each elected member’s party on the regional results pages.</p>'
            f'<details><summary>88 of 88 districts declared/final</summary><ul>{districts}</ul>'
            f'<a href="{sources["declarations"]}">VEC declaration schedule</a></details>'
            f'<details><summary>8 of 8 regions declared/final</summary><ul>{regions}</ul></details>'
            f'<p><a href="{sources["appointment"]}">Government Gazette</a> · Jess Wilson was appointed Premier on 30 November 2026.</p>')
    return (
        '<div class="vic-results" data-vic-results><h3>Final results</h3>'
        + seats('Legislative Assembly · 88 seats', a['parties'])
        + '<p>The Coalition won 74 seats. A majority takes 45.</p>'
        + seats('Legislative Council · 40 seats', c['partySeats'])
        + '<p>No party or coalition won a Council majority.</p>'
        + f'<p><a href="{sources["assembly"]}">VEC district results</a> · <a href="{sources["council"]}">VEC region results</a></p>'
        + f'<p class="vr-date">VEC summaries updated {escape(a["officialUpdated"])}. Dated snapshot, not a live feed.</p>'
        + detail + '</div>')


def archive_notice():
    return ('<aside class="vic-results vr-archive" aria-label="Election results and archive status">'
            '<h2>Final 2026 results and archived representation</h2><p>Voting ended on 28 November. '
            '<a href="../election/index.html#results">View final results for both houses</a>. '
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
              f'<a href="{target}">See final results for both houses</a>. '
              'The state-member records on this page are retained pre-election records with their original check dates; '
              'they are not a verified roster of the new Parliament. Earlier contestants and results remain historical.'
              '</p>'
              + district_declaration(page) + region_declaration(page) + '</aside><!-- vic-result-archive:end -->')
    body = re.sub(r'<!-- vic-result-archive:start -->.*?<!-- vic-result-archive:end -->', '', body, flags=re.S)
    body = body.replace('<h2>Current representation</h2>', '<h2>Pre-election representation archive</h2>')
    body = body.replace('Find the boundaries, current representation, previous election contestants', 'Find the boundaries, dated pre-election representation, previous election contestants')
    return notice + body
