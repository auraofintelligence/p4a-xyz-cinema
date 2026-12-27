"""Render only sourced Redland election news, process and confirmed milestones."""
from datetime import date, datetime, timedelta
from html import escape
import re

WAITING = 'Awaiting confirmation to begin'
START = '<!-- redland-election:start -->'
END = '<!-- redland-election:end -->'


def validate(election):
    assert election['timezone'] == 'Australia/Brisbane'
    bye = election['byElection']
    for item in (bye, bye['nominationDeadline']):
        date.fromisoformat(item['checked'])
        assert item['timingStatus'] in ('awaiting-confirmation', 'confirmed', 'cancelled', 'completed')
        if item['timingStatus'] == 'confirmed':
            day = date.fromisoformat(item['date'])
            target = datetime.fromisoformat(item['countdownTarget'])
            assert re.fullmatch(r'\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+10:00', item['countdownTarget'])
            assert target.date() == day and target.utcoffset() == timedelta(hours=10)
            assert item['source'].startswith('https://www.ecq.qld.gov.au/')
            assert item['dateBasis'].strip()
            if item.get('timePrecision') == 'calendar-day':
                assert target.hour == target.minute == target.second == 0
        elif item['timingStatus'] == 'awaiting-confirmation':
            assert item['date'] is None and item['countdownTarget'] is None
    candidates = bye.get('candidates', [])
    official_search = bye.get('officialCandidateSearch', {}).get('url')
    assert len({c['id'] for c in candidates}) == len(candidates)
    for candidate in candidates:
        status = candidate['status']
        certified = status in ('accepted-nomination', 'previously-certified')
        assert certified or status in ('announced-intention', 'withdrawn')
        assert candidate['source'].startswith('https://')
        date.fromisoformat(candidate['checked'])
        if candidate.get('announced'):
            date.fromisoformat(candidate['announced'])
        elif candidate.get('sourceType') == 'primary-statement':
            assert date.fromisoformat(candidate['statementPublished']) <= date.fromisoformat(candidate['checked'])
        elif candidate.get('sourceType') == 'media-report':
            date.fromisoformat(candidate['reported'])
        else:
            assert candidate.get('sourceType') == 'official-register' and certified
            assert candidate['source'] == official_search
        if certified:
            nomination_source = candidate.get('nominationSource') or ''
            assert nomination_source.startswith('https://www.ecq.qld.gov.au/') or (
                nomination_source.startswith('https://event.elections.qld.gov.au/') and nomination_source == official_search
            )
            if candidate.get('nominationChecked'):
                date.fromisoformat(candidate['nominationChecked'])
            if status == 'previously-certified':
                assert candidate['nominationStatus'] == 'previously-accepted'
                assert date.fromisoformat(candidate['nominationChecked']) < date.fromisoformat(candidate['currentListingChecked'])
                assert candidate['currentListingSourceId'] in {source['id'] for source in bye['sources']}
        elif status == 'announced-intention':
            assert candidate['nominationStatus'] == 'not-verified'
    if bye.get('pollEndsAt'):
        end = datetime.fromisoformat(bye['pollEndsAt'])
        start = datetime.fromisoformat(bye['countdownTarget'])
        assert end > start and end.utcoffset() == timedelta(hours=10)


def milestone(item, title, kind):
    e = lambda value: escape(str(value), quote=True)
    state = item['timingStatus']
    target = item.get('countdownTarget') or ''
    waiting = WAITING if state == 'awaiting-confirmation' else (
        'Cancelled — check the official ECQ notice.' if state == 'cancelled' else
        'Event completed — check the official ECQ status.' if state == 'completed' else
        'Official date confirmed. Live countdown requires JavaScript.')
    confirmed = state == 'confirmed'
    calendar_day = item.get('timePrecision') == 'calendar-day'
    date_html = ''
    if confirmed:
        readable = datetime.fromisoformat(target).strftime('%d %B %Y' if calendar_day else '%d %B %Y, %H:%M').lstrip('0')
        date_html = f'<p><time datetime="{e(item["date"] if calendar_day else target)}" style="white-space:normal">{e(readable)} AEST (Brisbane, UTC+10)</time></p>'
        if calendar_day:
            date_html += '<p>Countdown to the start of this Brisbane calendar date, not a polling opening time or postal deadline.</p>'
    units = ''.join(f'<span><strong>--</strong>{unit}</span>' for unit in ['days', 'hours', 'minutes', 'seconds'])
    return f'''<article class="local-card" data-redland-milestone data-kind="{e(kind)}" data-time-precision="{e(item.get('timePrecision', 'instant'))}" data-timing-status="{e(state)}" data-target="{e(target)}" data-ends="{e(item.get('pollEndsAt') or '')}">
<h3>{e(title)}</h3>{date_html}<p data-milestone-status role="status">{e(waiting)}</p>
<div class="local-clock" data-milestone-clock role="timer" aria-label="{e(title)} countdown" hidden>{units}</div>
<p class="local-source"><a href="{e(item['source'])}" target="_blank" rel="noopener noreferrer">Official ECQ timetable and updates</a></p></article>'''



def candidate_announcements(page, bye, link):
    candidates = bye.get('candidates', [])
    if not candidates:
        return ''
    official = bye.get('officialCandidateSearch')
    official_html = ('<p class="local-related">' + link(page, official['url'], official['label']) + '</p><p>ECQ publishes nominations after certification by the Returning Officer. A submitted nomination form or public campaign announcement is not yet a certified nomination. Use the official register for current certification status.</p>') if official else ''
    current_rows = []
    announcement_rows = []
    earlier_rows = []
    for c in candidates:
        public_links = ''.join(link(page, item['url'], item['label']) for item in c.get('publicLinks', []))
        links_html = '<div class="local-related">' + public_links + '</div>' if public_links else ''
        if c.get('announced'):
            source_date = 'Announced ' + c['announced'] + ' · Checked ' + c['checked']
        elif c.get('statementPublished'):
            source_date = 'Public statement ' + c['statementPublished'] + ' · Checked ' + c['checked']
        elif c.get('reported'):
            source_date = 'Reported ' + c['reported'] + ' · Checked ' + c['checked']
        else:
            source_date = 'ECQ listing checked ' + c['checked']
        source_link = link(page, c['source'], c.get('sourceLabel', 'Read the primary announcement'))
        nomination = ''
        if c['status'] == 'previously-certified':
            verified = escape(c['nominationChecked'])
            rechecked = escape(c['currentListingChecked'])
            nomination = f' ECQ certification previously observed {verified}. {link(page, official["url"], "Current register")} checked {rechecked}.'
        elif c['status'] == 'accepted-nomination' and c['nominationSource'] != c['source']:
            verified = c.get('nominationChecked') or c['checked']
            nomination = f' {link(page, c["nominationSource"], "ECQ certification")} checked {escape(verified)}.'
        card = f'<article class="local-card" data-candidate-status="{escape(c["status"])}"><h3>{escape(c["name"])}</h3><p><strong>{escape(c["statusLabel"])}</strong></p><p>{escape(c["summary"])}</p>{links_html}<p class="local-source">{escape(source_date)} · AEST (Brisbane, UTC+10). {source_link}.{nomination}</p></article>'
        if c['status'] == 'accepted-nomination':
            current_rows.append(card)
        elif c['status'] == 'announced-intention':
            announcement_rows.append(card)
        else:
            earlier_rows.append(card)
    candidate_label = 'candidate' if len(current_rows) == 1 else 'candidates'
    result = (
        '<div id="redland-candidate-announcements">'
        '<section id="redland-current-candidates" aria-labelledby="redland-current-candidates-title">'
        '<h3 id="redland-current-candidates-title">'
        + str(len(current_rows)) + ' ECQ-certified ' + candidate_label + '</h3>'
        + official_html + '<p>' + escape(bye['candidateCoverage']) + '</p>'
        '<div class="local-grid">' + ''.join(current_rows) + '</div></section>'
    )
    if announcement_rows:
        result += (
            '<section id="redland-unverified-candidate-announcements" aria-labelledby="redland-unverified-candidate-title">'
            '<h3 id="redland-unverified-candidate-title">Public announcements awaiting certification</h3>'
            '<div class="local-grid">' + ''.join(announcement_rows) + '</div></section>'
        )
    if earlier_rows:
        result += (
            '<details id="redland-earlier-candidate-records" class="local-panel">'
            '<summary>Earlier candidate records</summary>'
            '<p>These records are excluded from the current ECQ-certified candidate list.</p>'
            '<div class="local-grid">' + ''.join(earlier_rows) + '</div></details>'
        )
    return result + '<p>Announcing an intention to run is separate from lodging a formal nomination and ECQ accepting it. No formal nomination status is inferred from social media or news reporting.</p></div>'


def render(page, election, link):
    validate(election)
    bye = election['byElection']; vacancy = bye['vacancy']
    sources = {s['id']: s['url'] for s in bye['sources']}
    l = lambda key, label: link(page, sources[key], label)
    proposal = bye.get('postalVoting') or bye.get('postalVotingProposal')
    proposal_html = (f"<p>{escape(proposal['summary'])} {link(page, proposal['source'], 'Read the official postal-ballot update')}.</p>" if proposal else '')
    general = election['general']
    units = ''.join(f'<span><strong>--</strong>{unit}</span>' for unit in ['days', 'hours', 'minutes', 'seconds'])
    checked = date.fromisoformat(bye['checked']).strftime('%d %B %Y').lstrip('0')
    timing_copy = (f'At the {checked} check, ECQ’s election-events page did not list a Redland polling date or nomination deadline.'
                   if all(item['timingStatus'] == 'awaiting-confirmation' for item in (bye, bye['nominationDeadline']))
                   else f'Timetable checked {checked}. The panels show the separately verified status of each milestone.')
    deadline = bye['nominationDeadline']
    notice = bye.get('noticeOfElection', {})
    opening = bye.get('nominationsOpen', {})
    if notice.get('status') == 'issued':
        notice_copy = f'ECQ issued the notice of election on {date.fromisoformat(notice["date"]).strftime("%d %B %Y").lstrip("0")}. {link(page, notice["source"], "Read the formal notice of election")}.'
    else:
        notice_copy = f'Check {link(page, bye["source"], "ECQ’s official updates")} for the issued notice of election.'
    if deadline['timingStatus'] == 'confirmed':
        closes = datetime.fromisoformat(deadline['countdownTarget'])
        close_time = '12 noon' if (closes.hour, closes.minute) == (12, 0) else closes.strftime('%H:%M')
        opening_copy = (f' from {date.fromisoformat(opening["date"]).strftime("%d %B %Y").lstrip("0")}' if opening.get('date') else '')
        nomination_copy = f'The nomination window runs{opening_copy} until {close_time} AEST on {closes.strftime("%A %d %B %Y").replace(" 0", " ")}. No opening clock time is stated. {link(page, deadline["source"], "Check ECQ’s nomination timetable")}.'
        nomination_clock_copy = 'The nomination-deadline countdown uses the confirmed closing time.'
    else:
        nomination_copy = f'The nomination closing date and time have not been verified. {link(page, deadline["source"], "Check ECQ’s nomination timetable")}.'
        nomination_clock_copy = 'The nomination-deadline panel remains inactive until its closing time is confirmed.'
    declaration = bye.get('resultDeclaration')
    count = bye.get('counting')
    if count:
        assert count['stage'] == 'preliminary'
        assert date.fromisoformat(count['started']) <= date.fromisoformat(count['checked'])
        receipt = datetime.fromisoformat(proposal['receiptDeadline'])
        assert receipt.utcoffset() == timedelta(hours=10)
        receipt_label = receipt.strftime('%I:%M %p').lstrip('0').lower().replace(':00', '') + ' AEST on ' + receipt.strftime('%A %d %B %Y').replace(' 0', ' ')
        aggregate = count.get('aggregateReview')
        count_card = f'''<article class="local-card"><h3>About {count['availableOnElectionNightApprox']:,} votes on hand</h3><p>That was ECQ’s estimate of ballots available on election night. For the number counted so far and each candidate’s total, open the ECQ results and select Redland City.</p><p>{link(page, count['source'], 'Read ECQ’s 12 December update')}</p></article>'''
        if aggregate:
            count_card = f'''<article class="local-card"><h3>Count reported on 14 December</h3><p>ECQ reported {count['aggregateReview']['totalVotesCounted']:,} votes counted, about {count['aggregateReview']['approximatePercentOfVoters']}% of voters, as of “Sunday” in its 14 December statement. That means the preceding Sunday, 13 December; no snapshot time or timezone is printed. This is an aggregate snapshot, with no candidate tally or declaration verified here.</p><p>ECQ’s earlier estimate of about {count['availableOnElectionNightApprox']:,} ballots available on election night remains a separate measure.</p><p>{link(page, count['aggregateReview']['sourceUrl'], 'Read ECQ’s 14 December statement')}</p></article>'''
        snapshots = list(count.get('resultDataHistory', []))
        if count.get('resultDataReview'):
            snapshots.append(count['resultDataReview'])
        for latest in snapshots:
            reported = date.fromisoformat(latest['checked']).strftime('%d %B').lstrip('0')
            if latest.get('countPhaseStatuses'):
                preliminary = latest['countPhases']['preliminary']
                primary = latest['countPhases']['primary']
                difference = abs(preliminary['total_votes'] - primary['total_votes'])
                if difference:
                    difference_label = {1: 'one', 2: 'two'}.get(difference, f'{difference:,}')
                    phase_note = f'These separate phase totals differ by {difference_label} and are not added together.'
                else:
                    phase_note = 'These separate count phases have equal totals and are not added together.'
                statuses = latest['countPhaseStatuses']
                preliminary_status = statuses['preliminary']['literal']
                primary_status = statuses['primary']['literal']
                if preliminary_status == primary_status:
                    status_note = f"Both published status labels are {escape(preliminary_status)}."
                else:
                    status_note = f"The preliminary status is {escape(preliminary_status)}; the primary status is {escape(primary_status)}."
                detail = f"ECQ's results data reports preliminary {preliminary['total_votes']:,} votes ({preliminary['formal_count']:,} formal and {preliminary['informal_count']:,} informal), and primary {primary['total_votes']:,} votes ({primary['formal_count']:,} formal and {primary['informal_count']:,} informal), from {latest['totalEnrolled']:,} enrolled voters. {status_note} {phase_note}"
            else:
                detail = f"ECQ's results data reports {latest['totalVotesCounted']:,} votes counted from {latest['totalEnrolled']:,} enrolled voters. The published status is {escape(latest['countStatusLiteral'])}."
            declaration_note = 'The result files include the declared result.' if latest.get('declarationCount') else 'No declaration is listed in these result files.'
            count_card = f'''<article class="local-card"><h3>Count reported on {reported}</h3><p>{detail} {declaration_note}</p><p>Earlier dataset and statement snapshots remain separately dated history. November candidate certification and current office are separate records.</p><p>{link(page, latest['sourceUrl'], 'Read the official result-summary data')}</p></article>''' + count_card
        support = proposal.get('postElectionSupport')
        postal_support = (f'''<p>{escape(proposal['postElectionSupport']['summary'])}</p><p>{link(page, proposal['postElectionSupport']['sourceUrl'], 'Read the 14 December postal-vote update')} · {link(page, proposal['source'], 'Check postal voting details')}</p>''' if support else f'''<p>{link(page, proposal['source'], 'Check postal voting details')}</p>''')
        election_heading = 'Julie Kim Talty declared elected Mayor' if declaration else 'Counting is underway'
        election_intro = (f"ECQ's notice dated {date.fromisoformat(declaration['date']).strftime('%d %B %Y').lstrip('0')} declares {escape(declaration['winner'])} elected Mayor of Redland. " + link(page, declaration['sourceUrl'], 'Read the official declaration') + '.') if declaration else ('Voting closed at 6 pm AEST on <time datetime="' + escape(bye['date']) + '">12 December 2026</time>. The Electoral Commission of Queensland (ECQ) began counting first preferences that evening. It will declare the result once the outcome is certain.')
        preferences = bye.get('preferenceReview')
        if declaration and preferences:
            election_intro += (
                ' ' + escape(preferences['summary']) + ' '
                + link(page, preferences['sourceUrl'], 'ECQ preference totals') + ' · '
                + link(page, preferences['councilUrl'], 'Council handover plans')
            )
        if declaration:
            postal_support = '<details><summary>Earlier postal assistance notice, 14 December</summary>' + postal_support + '</details>'
        postal_instruction = 'The postal receipt deadline was' if declaration else 'ECQ must receive completed votes by'
        postal_followup = 'This deadline is preserved as election history.' if declaration else 'If you completed your ballot by the voting deadline and still have it, ECQ asks you to post it as soon as possible.'
        vacancy_copy = "Council's October notice named Julie Talty as Acting Mayor during the vacancy." if declaration else 'Julie Talty is Acting Mayor during the vacancy.'
        review_date = (preferences or declaration or count)['checked']
        division_notice = ''
        division = election.get('division6ByElection')
        if division:
            review = division['timetableReview']
            division_notice = (
                '<article class="local-card" id="division-6-election"><h3>' + escape(division['label']) + '</h3>'
                + '<p>' + escape(review['summary']) + '</p><p>'
                + link(page, 'states/qld/councils/redland/divisions/6/index.html#public-records', 'Division 6 vacancy')
                + ' · ' + link(page, review['sourceUrl'], 'Who can vote') + ' · '
                + link(page, division['sourceUrl'], 'ECQ announcement') + '</p></article>'
            )
        intro = f'''
<section class="local-panel accent" id="redland-mayoral-update" aria-labelledby="election-title">
<p class="local-kicker">Redland City · Mayoral by-election · Checked {date.fromisoformat(review_date):%d %B %Y}</p>
<h2 id="election-title">{election_heading}</h2>
<p>{election_intro}</p><p>Voting closed at 6 pm AEST on <time datetime="{escape(bye['date'])}">12 December 2026</time>.</p>
<p class="local-related">{link(page, count['resultsUrl'], 'View ECQ results' if declaration else 'Follow the ECQ count')}{link(page, '#redland-current-candidates', 'See the candidates')}</p>
{division_notice}
<div class="local-grid two">
{count_card}
<article class="local-card"><h3>Postal votes</h3><p>{postal_instruction} <strong><time datetime="{receipt.isoformat()}" style="white-space: normal; overflow-wrap: anywhere">{receipt_label}</time></strong>. {postal_followup}</p>{postal_support}</article>
</div>
<details><summary>How the by-election began</summary>
<p>Redland City Council confirms it received Jos Mitchell’s resignation on <time datetime="{escape(vacancy['date'])}">28 October 2026</time>. {vacancy_copy} {l('rcc-mayoral-vacancy-20261028', 'Read Council’s announcement')}.</p>
<p>{notice_copy}</p><p>{nomination_copy.replace('window runs', 'window ran')}</p></details>
'''
    else:
        intro = f'''
<section class="local-panel accent" id="redland-mayoral-update" aria-labelledby="election-title">
<p class="local-kicker">Redlands mayoral update · Checked {escape(bye['checked'])} · Australia/Brisbane</p>
<h2 id="election-title">Mayoral by-election: 12 December 2026, full postal ballot.</h2>
<p>Redland City Council confirms it received Jos Mitchell’s resignation on <time datetime="{escape(vacancy['date'])}">28 October 2026</time>. The mayoral office is vacant. Julie Talty continues as Acting Mayor during the election period. {l('rcc-mayoral-vacancy-20261028', 'Read Council’s announcement')}.</p>
{proposal_html}
<p>{notice_copy}</p><p>{nomination_copy}</p>
<p>{escape(timing_copy)} Each panel uses its own verified milestone. The election-day countdown is to the start of the calendar date. {escape(nomination_clock_copy)}</p>
<div class="local-grid two">{milestone(bye, 'Election day: full postal ballot', 'poll')}{milestone(bye['nominationDeadline'], 'Candidate nomination deadline', 'nominations')}</div>
<p class="local-source">Countdown and postal-deadline times are Brisbane time (AEST, UTC+10). Advertised office hours are retained as published; the opened ECQ page prints no timezone for them. Check ECQ for enrolment, ballot packs, postal deadlines and any changed notice. A full postal ballot does not imply ordinary in-person polling hours.</p>
'''
    return START + intro + f'''
{candidate_announcements(page, bye, link)}
<details><summary>How the replacement process works</summary>
<ol class="local-list"><li><strong>A vacancy, then an election.</strong> A mayoral vacancy in the beginning or middle of a council term is filled by a by-election. In the final part it is filled by appointing a sitting councillor. The final part of this term begins on 16 March 2027, the third anniversary of the 2024 election; the 28 October 2026 vacancy is earlier. The deputy mayor acts during the vacancy. {l('qld-local-government-act', 'Local Government Act 2009, ss 161, 164–165')}.</li>
<li><strong>Use the official notice.</strong> The returning officer fixes the by-election day. The ordinary rule is within two months of the vacancy; the issued notice supplies the actual timetable. The notice sets a nomination day 8–18 calendar days after publication and 18–42 days before polling. {l('qld-local-government-electoral-act', 'Local Government Electoral Act 2011, ss 24–25')}.</li>
<li><strong>Nominations come before voting.</strong> Nominations must reach the returning officer before noon on the official nomination day (s 27). Eligibility, required training, nomination, campaign accounts and disclosure obligations are explained in the {l('ecq-candidate-guidance', 'ECQ candidate guide')}. Considering standing, announcing an intention and an accepted nomination are different stages.</li>
<li><strong>Check the result.</strong> Follow ECQ’s nomination, voting, count and declaration notices. A countdown reaching its target does not establish that polling occurred or somebody was elected. Council says the elected mayor will serve until the next local elections in 2028.</li></ol></details>
<details><summary>Ordinary 2028 election and earlier records</summary><p>The separate ordinary council cycle remains {escape(general['date'])}, derived from ECQ’s calendar rule and subject to regulation and the official timetable. Its original check date is {escape(general['checked'])}; it is not this by-election’s polling date.</p><p class="local-clock" data-ordinary-election-status>{WAITING}</p><p>The ordinary-cycle date is indicative only. No countdown begins until an official election date is confirmed.</p><p>{link(page, 'content/local/redland-election.json', 'Current election data and source checks')} · {link(page, 'content/local/history/redland-election-2026-10-16.json', 'Earlier conditional snapshot, 16 October 2026')}</p></details>
</section>
''' + END


def apply_block(text, page, election, link, overview=False):
    block = render(page, election, link)
    if START in text:
        match = re.search(re.escape(START) + r'[\s\S]*?' + re.escape(END), text)
    else:
        legacy = r'<section class="local-panel accent" aria-labelledby="election-title">[\s\S]*?</noscript></section>'
        match = re.search(legacy, text)
    if not match:
        raise ValueError('Existing election section not found: ' + page)
    if overview:
        text = text[:match.start()] + text[match.end():]
        nav = re.search(r'<nav class="local-nav"[\s\S]*?</nav>', text)
        if not nav: raise ValueError('Local navigation missing')
        return text[:nav.end()] + block + text[nav.end():]
    return text[:match.start()] + block + text[match.end():]


def sources_section(page, election, link):
    bye = election['byElection']
    rows = ''.join('<li>' + link(page, s['url'], s['title']) + ' - checked ' + escape(s['checked']) + '</li>' for s in bye['sources'])
    return f'<section class="local-panel" id="redland-election-sources"><h2>Mayoral by-election: dates, announcements and sources</h2><p>Council confirms the October vacancy and the acting arrangement at that time. {escape(bye["status"])} Candidate records identify whether the source is a public announcement or an ECQ certification.</p><ul class="local-list">{rows}</ul><p>{link(page, "states/qld/councils/redland/index.html#redland-mayoral-update", "By-election updates and results")} · {link(page, "content/local/redland-election.json", "Canonical timing data")} · {link(page, "content/local/history/redland-election-2026-10-16.json", "Earlier conditional snapshot")}</p></section>'


def apply_page(page, text, election, link):
    base = 'states/qld/councils/redland/'
    if page in (base + 'index.html', base + 'candidates/index.html'):
        text = apply_block(text, page, election, link, overview=page == base + 'index.html')
        if election['byElection'].get('counting'):
            text = re.sub(r'<script type="module" src="(?:\.\./)*assets/redland-election-clock\.mjs[^"]*"></script>', '', text)
        elif 'assets/redland-election-clock.mjs' not in text:
            # Existing link helper gives the correct relative path at either depth.
            from pathlib import PurePosixPath
            prefix = '../' * (len(PurePosixPath(page).parts) - 1)
            text = text.replace('</body>', f'<script type="module" src="{prefix}assets/redland-election-clock.mjs?v=20261108"></script></body>')
    elif page == base + 'sources/index.html':
        section = sources_section(page, election, link)
        if 'id="redland-election-sources"' in text:
            text = re.sub(r'<section class="local-panel" id="redland-election-sources">[\s\S]*?</section>', lambda _: section, text, count=1)
        else:
            anchor = '<section id="statistics">'
            if anchor not in text: raise ValueError('Source page statistics anchor missing')
            text = text.replace(anchor, section + anchor, 1)
    else:
        return text
    text = text.replace('redland-election-clock.mjs?v=20261028', 'redland-election-clock.mjs?v=20261108')
    if page == base + 'candidates/index.html':
        text = text.replace('If a mayoral by-election is called.', 'Following the confirmed mayoral vacancy.')
        text = text.replace('Begin with an official vacancy and election notice, then use the current ECQ candidate guidance. A possible by-election is a branch in this journey; it does not need to happen for local work to continue.', 'Council has confirmed the vacancy and a by-election is required. Follow the official ECQ notice and current candidate guidance. Community work can also continue outside office.')
        if election['byElection'].get('counting'):
            text = text.replace('People, records and possible elections.', 'Redland mayoral candidates and results')
            text = text.replace('Understand public responsibilities, inspect the evidence and follow the official process if an election is called.', 'Follow the count and explore the public records of candidates for mayor.')
            text = text.replace('Following the confirmed mayoral vacancy.', 'From nomination to handover')
            text = text.replace('Council has confirmed the vacancy and a by-election is required. Follow the official ECQ notice and current candidate guidance. Community work can also continue outside office.', 'Nominations and voting have closed. Here is how the role passes to the elected mayor.')
    from page_review_register import reviewed_page_entries
    stamp = max(election['changed'], next((row['lastUpdated'] for row in reviewed_page_entries() if row['path'] == page), election['changed']))
    readable = date.fromisoformat(stamp).strftime('%d %B %Y').lstrip('0')
    text = re.sub(r'(<div class="local-stamp"><span>Started 16 October[^<]*Updated )<time[^>]*>[^<]*</time>', lambda m: m[1] + f'<time datetime="{stamp}">{readable}</time>', text, count=1)
    return text

