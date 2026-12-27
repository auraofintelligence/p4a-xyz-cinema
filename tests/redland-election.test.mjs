import {test} from 'node:test';
import assert from 'node:assert/strict';
import {milestoneState} from '../assets/redland-election-clock.mjs';

test('unconfirmed, missing, date-only and wrong-offset dates never start a timer', () => {
  for (const item of [{status:'awaiting-confirmation'}, {status:'confirmed'}, {status:'confirmed',target:'2026-11-01'}, {status:'confirmed',target:'2026-11-01T08:00:00+11:00'}]) {
    assert.deepEqual(milestoneState(item), {text:'Awaiting confirmation to begin', active:false});
  }
});
test('synthetic nomination cutoff uses Brisbane time and closes at the exact instant', () => {
  const item = {status:'confirmed',kind:'nominations',target:'2026-11-02T12:00:00+10:00'};
  assert.deepEqual(milestoneState(item, Date.parse('2026-11-01T12:00:00+10:00')).values, [1,0,0,0]);
  assert.deepEqual(milestoneState(item, Date.parse('2026-11-02T01:59:59Z')).values, [0,0,0,1]);
  for (const now of ['2026-11-02T02:00:00Z','2026-11-03T00:00:00Z']) {
    const state = milestoneState(item, Date.parse(now)); assert.equal(state.active,false); assert.match(state.text,/Nominations closed/);
  }
});
test('synthetic poll changes status at opening/close and never declares a result', () => {
  const item = {status:'confirmed',kind:'poll',target:'2026-11-14T08:00:00+10:00',ends:'2026-11-14T18:00:00+10:00'};
  assert.equal(milestoneState(item, Date.parse('2026-11-13T21:59:59Z')).active,true);
  assert.match(milestoneState(item, Date.parse('2026-11-13T22:00:00Z')).text,/Check ECQ/);
  assert.match(milestoneState(item, Date.parse('2026-11-14T08:00:00Z')).text,/hours have ended/);
  assert.equal(milestoneState({...item,status:'cancelled'}).active,false);
  assert.equal(milestoneState({...item,status:'completed'}).active,false);
});

test('candidate presentation keeps requested order and public links separate from nomination status', async () => {
  const {readFile} = await import('node:fs/promises');
  const data = JSON.parse(await readFile(new URL('../content/local/redland-election.json', import.meta.url), 'utf8'));
  const {candidates, officialCandidateSearch} = data.byElection;
  const originalOrder = ['jasmine-person','julie-talty','rowanne-mckenzie','don-brown','gary-williamson'];
  assert.deepEqual(candidates.filter(c => originalOrder.includes(c.id)).map(c => c.id), originalOrder);
  for (const c of candidates) {
    if (c.status === 'announced-intention') assert.equal(c.nominationStatus, 'not-verified');
    if (c.status === 'accepted-nomination') {
      assert.equal(c.nominationStatus, 'accepted');
      assert.equal(c.nominationSource, officialCandidateSearch.url);
      assert.match(c.nominationChecked, /^\d{4}-\d{2}-\d{2}$/);
    }
    if (c.status === 'previously-certified') {
      assert.equal(c.nominationStatus, 'previously-accepted');
      assert.equal(c.nominationSource, officialCandidateSearch.url);
      assert.ok(c.nominationChecked < c.currentListingChecked);
      const review = data.byElection.sources.find(s => s.id === c.currentListingSourceId);
      assert.equal(review?.url, officialCandidateSearch.url);
      assert.equal(review?.checked, c.currentListingChecked);
    }
  }
  const publicLinks = id => candidates.find(c => c.id === id).publicLinks;
  assert.equal(publicLinks('jasmine-person')[0].url, 'https://jasmineformayor.au/');
  assert.equal(publicLinks('julie-talty')[1].url, 'https://julietalty.au/');
  assert.match(publicLinks('julie-talty')[0].url, /redland\.qld\.gov\.au\/.+Division-6/);
  assert.match(publicLinks('rowanne-mckenzie')[0].url, /redland\.qld\.gov\.au\/.+Division-7/);
  for (const route of ['index.html','candidates/index.html']) {
    const html = await readFile(new URL('../states/qld/councils/redland/' + route, import.meta.url), 'utf8');
    const current = candidates.filter(c => c.status === 'accepted-nomination');
    const awaiting = candidates.filter(c => c.status === 'announced-intention');
    const earlier = candidates.filter(c => ['previously-certified', 'withdrawn'].includes(c.status));
    const currentHtml = html.match(/<section id="redland-current-candidates"[\s\S]*?<\/section>/)?.[0];
    const awaitingHtml = html.match(/<section id="redland-unverified-candidate-announcements"[\s\S]*?<\/section>/)?.[0];
    const earlierHtml = html.match(/<details id="redland-earlier-candidate-records"[\s\S]*?<\/details>/)?.[0];
    assert.equal(current.length, 12);
    assert.equal(earlier.length, 1);
    assert.match(currentHtml, /12 ECQ-certified candidates/);
    assert.equal(currentHtml.match(/data-candidate-status=/g)?.length, current.length);
    assert.ok(!currentHtml.includes('<h3>Liela D’Rose</h3>'));
    assert.ok(earlierHtml.includes('<h3>Liela D’Rose</h3>'));
    assert.ok(!earlierHtml.match(/^<details[^>]*\sopen(?:\s|=|>)/));
    for (const [groupHtml, members] of [[currentHtml, current], [awaitingHtml, awaiting], [earlierHtml, earlier]]) {
      if (!members.length) {
        assert.equal(groupHtml, undefined);
        continue;
      }
      assert.ok(groupHtml);
      let previous = -1;
      for (const candidate of members) {
        const position = groupHtml.indexOf('<h3>' + candidate.name + '</h3>');
        assert.ok(position > previous, candidate.name);
        previous = position;
      }
    }
    for (const c of candidates) {
      for (const item of c.publicLinks || []) {
        assert.ok(html.includes(item.url.replaceAll('&', '&amp;')), item.url);
      }
    }
  }
});

test('official deadline, exact AEST expiry and certified-candidate link stay distinct from announcements', async () => {
  const {readFile} = await import('node:fs/promises');
  const data = JSON.parse(await readFile(new URL('../content/local/redland-election.json', import.meta.url), 'utf8'));
  const d = data.byElection.nominationDeadline;
  assert.equal(d.countdownTarget, '2026-11-19T12:00:00+10:00');
  assert.equal(d.timingStatus, 'confirmed');
  assert.equal(data.byElection.nominationsOpen.countdownTarget, undefined);
  const item = {status:d.timingStatus,kind:'nominations',target:d.countdownTarget};
  assert.deepEqual(milestoneState(item, Date.parse('2026-11-19T01:59:59Z')).values, [0,0,0,1]);
  for (const now of ['2026-11-19T02:00:00Z', '2026-11-20T00:00:00Z']) {
    const state = milestoneState(item, Date.parse(now)); assert.equal(state.active, false); assert.match(state.text, /Nominations closed/);
  }
  assert.equal(data.byElection.officialCandidateSearch.url, 'https://event.elections.qld.gov.au/Events/VoteCardsView?EventID=653&EventType=8');
  for (const route of ['index.html', 'candidates/index.html']) {
    const html = await readFile(new URL('../states/qld/councils/redland/' + route, import.meta.url), 'utf8');
    assert.doesNotMatch(html, /data-redland-milestone|redland-election-clock|possible elections/);
    if (data.byElection.resultDeclaration) {
      assert.ok(html.includes('Julie Kim Talty declared elected Mayor'));
      assert.ok(html.includes('24 December 2026'));
      assert.ok(!html.includes('It will declare the result once the outcome is certain.'));
      assert.equal(data.byElection.resultDeclaration.currentOfficeTransitionVerified, false);
      assert.ok(html.includes('Mayor-elect'));
      assert.ok(html.includes('21.73% of first preferences'));
      assert.ok(html.includes('25,288 votes and Melissa Millar received 24,227'));
      assert.ok(html.includes('early January 2027'));
    } else assert.ok(html.includes('Counting is underway'));
    const count = data.byElection.counting;
    const available = Number(count.availableOnElectionNightApprox).toLocaleString('en-AU');
    const aggregate = count.aggregateReview;
    if (aggregate) {
      const dateLabel = value => new Intl.DateTimeFormat('en-AU', {day:'numeric',month:'long',timeZone:'UTC'}).format(new Date(value + 'T00:00:00Z'));
      const published = dateLabel(aggregate.published);
      assert.ok(html.includes('Count reported on ' + published));
      assert.ok(html.includes(Number(aggregate.totalVotesCounted).toLocaleString('en-AU') + ' votes counted'));
      assert.ok(html.includes('about ' + aggregate.approximatePercentOfVoters + '% of voters'));
      assert.ok(html.includes('its ' + published + ' statement'));
      if (aggregate.asOf.calendarDate) assert.ok(html.includes(dateLabel(aggregate.asOf.calendarDate)));
      assert.ok(html.includes('about ' + available + ' ballots available on election night'));
      assert.ok(html.includes('separate measure'));
      if (aggregate.asOf.time === null && aggregate.asOf.timezone === null) assert.ok(html.includes('no snapshot time or timezone is printed'));
      if (aggregate.candidateTalliesVerified === false) assert.ok(html.includes('no candidate tally or declaration verified here'));
    } else {
      assert.ok(html.includes('About ' + available + ' votes'));
    }
    assert.ok(html.includes('5 pm AEST on Tuesday 22 December 2026'));
    assert.ok(html.includes('<time datetime="' + data.byElection.postalVoting.receiptDeadline + '" style="white-space: normal; overflow-wrap: anywhere">'));
    assert.ok(html.includes(data.byElection.counting.resultsUrl));
    assert.ok(html.includes('12 noon AEST on Thursday 19 November 2026'));
    assert.ok(html.includes('No opening clock time is stated.'));
    assert.ok(html.includes('Check ECQ’s certified candidates'));
    assert.ok(html.includes('certification by the Returning Officer'));
    assert.ok(!html.includes('nomination-deadline panel remains inactive'));
  }
});

test('Division 6 is a separate vote with its own schedule', async () => {
  const {readFile} = await import('node:fs/promises');
  const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');
  const {division6ByElection: division, byElection: mayor} = JSON.parse(await read('content/local/redland-election.json'));
  assert.equal(division.triggerEventId, mayor.id);
  assert.notEqual(division.id, mayor.id);
  assert.equal(division.timezone, 'Australia/Brisbane');
  if (division.timingStatus === 'awaiting-confirmation') {
    assert.equal(division.date, null);
    assert.equal(division.dateTime, undefined);
    for (const path of ['index.html', 'candidates/index.html']) {
      const html = await read('states/qld/councils/redland/' + path);
      const notice = html.split('id="division-6-election">')[1].split('</article>')[0];
      assert.ok(notice.includes(division.label));
      assert.ok(notice.includes('Only eligible Division 6 voters'));
      assert.doesNotMatch(notice, /data-countdown|data-redland-milestone/);
    }
  }
});
