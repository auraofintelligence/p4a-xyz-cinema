"""Refresh the home and state results panels without network requests."""
import re
from vic_results import ROOT, results_html, national_archive_body
from web_link_policy import external_links
from page_review_register import reviewed_page_entries


def write(path, content):
    if path.read_text(encoding='utf-8') != content:
        newline = '\r\n' if b'\r\n' in path.read_bytes() else '\n'
        path.write_bytes(content.replace('\r\n', '\n').replace('\n', newline).encode('utf-8'))


def style(page, prefix):
    if 'assets/vic-results.css' not in page:
        page = page.replace('</head>', f'<link rel="stylesheet" href="{prefix}assets/vic-results.css?v=20261207">\n</head>')
    return page


def build():
    path = ROOT / 'index.html'
    page = path.read_text(encoding='utf-8')
    panel = '''<section class="vic-home-feature" aria-labelledby="vic-home-title" data-vic-results-home>
      <div class="vic-home-card vic-home-results">
        <div><p class="eyebrow">Victoria / 2026 election results</p>
          <h2 id="vic-home-title">Victoria voted.<br>All seats decided.</h2>
          <p>Victoria elected 128 members on <time datetime="2026-11-28">28 November 2026</time>. Find the elected member for your district and the five members for your region.</p>
          <div class="hero-actions"><a class="button button-primary" href="states/vic/election/index.html#results">Election results and seats</a><a class="button button-secondary" href="states/vic/map/index.html">Find your electorate</a></div>
          <div class="vic-home-links"><a href="states/vic/index.html">Victoria overview</a><a href="pages/about.html">About this project and its sources</a></div>
        </div>''' + results_html(compact=True) + '</div></section>'
    page, count = re.subn(r'<section class="vic-home-feature".*?</section>', panel, page, count=1, flags=re.S)
    assert count == 1
    page = re.sub(r'\s*<script src="assets/vic-(?:home-card|early-voting)\.js[^\"]*" defer></script>', '', page)
    write(path, external_links(style(page, '')))
    path = ROOT / 'states/vic/index.html'
    page = path.read_text(encoding='utf-8')
    panel = '<!-- vic-results:start --><section class="section" id="results"><p class="eyebrow">28 November 2026 election</p><h2>Final seat count</h2>' + results_html() + '<p><a href="election/index.html#results">Election results and records</a></p></section><!-- vic-results:end -->'
    if '<!-- vic-results:start -->' in page:
        page = re.sub(r'<!-- vic-results:start -->.*?<!-- vic-results:end -->', panel, page, flags=re.S)
    else:
        page = page.replace('<section class="section state-summary-grid">', panel + '\n<section class="section state-summary-grid">', 1)
    page = page.replace('Party seats and named crossbench.', 'Pre-election Parliament archive.')
    page = page.replace('These totals are the data layer future agents should refresh when resignations, recounts or by-elections change the map.', 'The October 2026 composition below is historical. It is not the 2026 result or the new Parliament. Use the results panel above for the dated count.')
    write(path, external_links(style(page, '../../')))
    review_dates = {row['path']: row['lastUpdated'] for row in reviewed_page_entries(ROOT)}
    for path in [*(ROOT / 'states/vic/electorates').rglob('index.html'), ROOT / 'states/vic/places/state/index.html']:
        page = path.read_text(encoding='utf-8')
        notice = national_archive_body(path.relative_to(ROOT).as_posix(), '')
        page, count = re.subn(r'<!-- vic-result-archive:start -->.*?<!-- vic-result-archive:end -->', notice, page, flags=re.S)
        assert count == 1, path
        updated = review_dates[path.relative_to(ROOT).as_posix()]
        page, count = re.subn(r'Page implementation updated <time datetime="[^"]+">[^<]+</time>',
                             f'Page implementation updated <time datetime="{updated}">{updated}</time>', page)
        assert count == 1, path
        write(path, external_links(page))
    print('Built dated Victoria results panels and district declaration notices.')


if __name__ == '__main__':
    build()
