# Redland City local journey: build and refresh history

This append-only record covers the local civic workbench, not a complete history of Redland City. It does not replace `content/history/qld.md` or supply an additional state to the state-page generator. The reviewed place snapshot is `content/councils/redland.json`; connection content is `content/local/redland-connections.json`.

## 16 October 2026: first local build scope

- Authorisation: build the local `p4a-xyz-cinema` version, drilling from the existing States and Queensland pages through councils to Redland City. Publishing and a personal candidacy announcement are outside this build authorisation.
- Public route: `pages/states.html` -> `states/qld/index.html` -> `states/qld/councils/index.html` -> `states/qld/councils/redland/index.html`. Direct arrivals at deeper pages retain place context and a route back.
- Pattern: connected places, local questions/Twinkles, systems and proposals, public people/records and dated data. Possibilities, participation and outcomes continue the journey. Optional public Genesis/personal-development reflection belongs within candidates.
- Map requirement: actual attributed Wikipedia/Wikimedia or electoral commission raster maps; no new SVG maps or invented boundaries in this local journey. Preserve map editions and source-specific rights. Boundary-overlap percentages require documented analysis, not visual estimation.
- Public status: a reviewed static GitHub Pages workbench. A possible mayoral by-election remains conditional until supported by official evidence. No individual is declared a candidate by this build record.
- Braided economy: preserve distinct linked accounts of what it cost, what was given freely and what changed. Do not turn C-Hours into a fixed money conversion or claim operational issuance.
- Reuse guide: `docs/agents/local-place-pattern.md`, version 1.0, dated 16 October 2026. It defines source fields, evidence limits, agent continuity, refresh triggers and scoped verification for expansion to other councils or electorates.
- Dating: this is the implementation change date, Australia/Brisbane. Each observation, map edition, official event and source check retains its own date in the source records. Regeneration does not refresh a fact automatically.
- Election timing scope: `content/local/redland-election.json` holds the shared hub/candidate countdown record for the next ordinary local election, 25 March 2028. This is derived from ECQ's last-Saturday-in-March four-year rule, subject to regulation, with the ECQ election-events source checked 16 October 2026. The AEST calendar timer reaches the start of election day, not poll opening. Early-voting opening/closing dates and locations require their own official notice; dates remain null until sourced. A possible mayoral by-election has a separate null date and no countdown until officially announced. Passed dates require a status check, not an assumed result or automatically rolled cycle.

Source-check coverage, map attribution and any unresolved data gaps belong in the reviewed place source records and public sources page. Validation results must be recorded after the completed build is tested; this entry is not itself a claim that tests have passed.

## 17 October 2026: national raster map acquired

- Added `assets/maps/australian-states-wikipedia.png` and its separate source metadata file for the existing States entry route. The PNG was obtained from the exact thumbnail URL returned by Wikimedia Commons' imageinfo API, not generated or redrawn locally.
- Source: [Australian states map by PoliticsMaps](https://commons.wikimedia.org/wiki/File:Australian_states_map.svg), dated 9 March 2024, CC0 1.0 Universal Public Domain Dedication. The local PNG is 1280 by 1169 pixels, 57,619 bytes. Exact original/API/raster URLs, timestamps, original SHA-1 and local SHA-256 are in `assets/maps/australian-states-wikipedia.json`.
- Asset verification performed: source file page and API metadata checked, PNG signature and local hash checked, and the downloaded map visually inspected. The map is national state/territory orientation, not an official electoral boundary dataset or evidence for percentage overlaps. State labels and keyboard links are a separate public navigation layer.
- This source check and acquisition occurred on 17 October 2026, Australia/Brisbane. The underlying map remains dated 9 March 2024; the other research snapshots are not re-dated. Final build completion and end-to-end validation remain to be recorded after those checks occur.

## Future refresh entry format

## 17 October 2026: first local pass completed and checked

- Implemented eight static pages covering Queensland councils, the Redland overview, searchable connections, possibilities, people/elections, participation, outcomes and sources. The official ECQ 2019 final council divisions map was successfully retrieved in the public browser and retained with its original PDF, credits and dated limits. It is the default local map; historical locator/election maps remain labelled references rather than default current displays.
- Added the requested active AEST clock, independent early-voting/by-election source fields, no-script form protection and a private journey-note download. Early-voting and by-election dates remain unavailable rather than assumed. The download was exercised with synthetic test wording and its Markdown output inspected; no public submission was made.
- Validation: eight pages, 844 local references, 43 unique connected records, 24 illustrative local Twinkles, 18 indicators and ten map records passed the scoped structural/source checks. JavaScript syntax and before/on/after AEST election-clock and early-voting-window tests passed. Synthetic early-voting test dates are not published voting arrangements.
- Re-running the generator preserved all 15 generated/integrated output files exactly. The States -> Queensland -> councils -> Redland route was followed in the browser; search, a related-system link, no-results/reset, a malformed outreach fragment and the download were exercised. The phone-width overview was visually inspected in a 390px iframe fixture; this is not physical-device testing.
- Local preview: `node scripts/serve.mjs`, default `http://127.0.0.1:8768/pages/states.html`. The server binds to loopback. The earlier unsuccessful Python preview processes were stopped. No commit, push, remote update or publication occurred.
- First-pass limits: public-record and candidate pathways are implemented; individual candidate dossiers and a locally collected vote-history database are not populated. No local project outcome, C-Hour issuance, public support percentage or exact electorate-overlap percentage is claimed. Changes are dated 16-17 October; source checks retain their own dates.

## Future refresh entry format (continued)

## 17 October 2026: interactive council map and tablet correction

- Corrected the initial missing interaction: the Queensland portal now contains a real pan/zoom/select/search council map, not only buttons leading to a regional picture. The council directory reuses the exact same generated component. Canvas draws retained source geometry without SVG, tracing or simplification.
- Downloaded the authoritative Queensland Government administrative boundary layer referenced through ECQ spatial guidance. It contains 77 councils plus Weipa Town Authority, 317,588 coordinate pairs, retained islands/holes and explicit source rights/dates in `content/councils/qld-map-sources.json`. Source codes are not ABS codes. Marine administrative extent is not land area.
- Added drag, wheel/button/keyboard zoom, two-pointer pinch handling, polygon selection, matching council search, selected-place status and the Redlands open route. Other council journeys are clearly unbuilt rather than linked to invented local pages.
- Fixed the reported tablet navigation problem: choices and long map labels wrap, buttons do not shrink through their text, and no horizontal page strip is required. Native browser checks confirmed drag, zoom, direct Brisbane polygon selection, Redlands search, reset and the local route. Independently checked picking fixtures passed for Cleveland, Dunwich, Point Lookout, Russell, Macleay, Coochiemudlo, Brisbane CBD, Moreton Island and Logan Central. A 680px Redland frame and a 390px map frame reported zero control overlap and no page overflow; the phone fixture used synthetic DPR2 and correct doubled canvas pixels. No physical pinch-device test is claimed.
- Extended the scoped validator to require the interactive map and search directly on both Queensland routes, all 78 source areas, unique codes and one asset inclusion per page. Earlier checks remain dated records of the first pass; this entry records the correction. No publication or push.

## 17 October 2026: exact geographic base and transparent boundaries

- Corrected the initial solid administrative-area display, which made marine council extent look like Queensland's land coastline. Added the unchanged official Queensland QldMap Topo geographic PNG with exact returned extent and visible source attribution. Coastlines, islands, roads and place names now come from that official raster, not inferred from council polygons.
- Switched raster and retained source polygons to the same EPSG:3857 projection and viewport transform. Canvas uses transparent council fills and accurate selection outlines. Source coordinates are unchanged; no SVG, tracing or synthetic geography is used. Zoom-specific PNG detail comes from the same official service; the local whole-state image remains available when online detail cannot load.
- Recorded source licence, publisher copyright year, export response, PNG dimensions/hash, actual returned extent, review date and refresh instructions in `content/councils/qld-basemap-sources.json`. Verified the geographic display at Redlands and re-ran the nine exact source-based picking fixtures and tablet/phone layout checks after the projection change. The validator now checks raw/delivery coordinate identity, geographic PNG signature/hash and shared extent. No new political research date, publication or push.

Append the actual check date, time zone, place/scope, trigger, checked primary sources, changed/no change/needs follow-up outcome, preserved previous-record reference, affected outputs, validation performed and remaining limitations. If a source was inaccessible or not checked, say so. Never backfill a check date from a page's build time.

## 17 October 2026: quieter colour and the same journey into ten divisions

- Replaced the default detailed-road base with the official Queensland QldBase_Pastel PNG. It keeps faint grey roads and place labels; Detailed roads offers the optional QldMap Topo style. These are official cached styles, not a road-free layer. Added soft transparent area colours with no political meaning. Physical geography, actual returned extents, source rights and copyright years remain preserved.
- Extended the same generic map widget and renderer from Queensland council selection into Redland City's ten divisions, with the same drag/zoom/search/select/inspect/open pattern and ten public division overview pages. The Redland overview now has one interactive map; historical source maps remain in Sources & data with their own dates and qualifications.
- Retained the official current 2024 division response unchanged: ten polygons, ten closed rings and 7,858 coordinate pairs; SHA-256 bc2cc7ef4994b49c93f1ddafd462352538e4db63e3f7c6f1be00b06e5a24b8bf. Source and refresh record: content/councils/redland-divisions-sources.json. The underlying Redland review dates from 2019; current spatial edition and retrieval date are separately labelled. No SVG, tracing, simplification or fabricated boundary geometry.
- Division overviews connect to current official councillor information and the wider local journey. Unavailable division statistics are labelled honestly; council-wide data is not relabelled as division data. Local Twinkle seeds follow content/rooms/twinkle.html#format: one gripe, one breath, a spoken seed, with serious context and evidence underneath and the existing quiet-care guidance and rules.
- This entry records the implementation and its source trail, checked 17 October 2026, Australia/Brisbane. Browser and structural QA results are recorded by the main verification step separately; no new pass is inferred from documentation. Refresh triggers include an ECQ boundary determination, councillor change, new compatible statistics, changed basemap terms/extent, or canonical Twinkle-format revision. Earlier entries remain as the chronological record. No publication or push.

### 17 October 2026: completed division and Twinkle checks

The scoped check passed for 19 generated pages and 1,414 local references. All 10 division geometries match the retained current source, with no simplified coordinates or SVG. The Redlands overview contains exactly one interactive canvas and no duplicate raster maps. Browser checks passed for 12 mainland/island division points and 9 council points; tablet and phone fixtures showed no button overlap or horizontal page overflow, including synthetic DPR2. Search for Russell selected Division 5, its overview opened, and the return link restored that selected division. Direct polygon selection and dragging worked. The detailed-road switch changes the official raster style while preserving the selected boundary. Twinkle filtering shows 24 spoken seeds; a context-only search still finds the retained serious explanation. The AEST countdown and synthetic early-voting-window checks also passed. These checks do not imply physical-device pinch testing or new published election dates.

## 17 October 2026: explicit page dates and readable navigation

Added content/history/civic-page-review-register-2026-10-17.json and docs/releases/2026-10-17-page-and-rule-register.md. All 19 new pages are listed with documented work start, first verified build, last implementation update, change notes and review triggers; six rule documents retain their own versions/update dates. Existing States, Queensland, Maps and sitemap pages are labelled modified rather than newly created. Source observation/check dates remain separate. The public Sources & dates page now renders the register at #review-register. Corrected the division directory's inherited 16 October start stamp to its 17 October addition.

Updated the human-readable sitemap, its canonical copy and full 177-page inventory; README quick routes; shared Index links and selected footer paths. The sitemap groups pages by purpose, repeats the actual Redlands journey order and lists divisions numerically. Its durable generator owns the sitemap and both older generators delegate to it. Main local generation preserves the reviewed navigation block.

Validation: all 19 page-date entries match generated routes and visible stamps; local and registered-contract references pass. Browser checks cover Division 5 search, no-results/reset, Index search and opening the review register. Synthetic 390px/680px sitemap and 390px expanded date tables show no horizontal page overflow or overlapping navigation controls. Existing Victoria map/source-parity checks still pass. Uploaded/publication status remains local build and refreshed preparation bundle; no push or deployment.

## 17 October 2026: search discovery without a rights change

Added root robots.txt, sitemap.xml and llms.txt following the recent Aura Genesis examples. The human sitemap build now also regenerates crawler discovery from the 177-route public inventory, with implementation dates only for the 24 explicitly recorded updates. Separate search and GPTBot training crawl requests preserve the existing licence and third-party terms; no additional reuse permission or indexing guarantee is granted. Discovery validation, actual-route coverage, source/public parity, supported-date checks and local HTTP content types passed. The unchanged licence's Windows/Git line endings are handled explicitly; altered licence content fails. Added the check to GitHub validation and the files to the source-upload allowlist. Evidence: qa/redland-20261017/discovery-results.json. Review when routes, domain, scope, recorded dates, crawler policy, format or rights change. Local/prepared only.

## 17 October 2026: individual lyric links before publication

On the user's supplied i-C-infinity-music-universe archive, verified all eleven referenced songs' individual lyric pages returned HTTP 200 and contain lyrics. Recorded reviewed destinations in content/local/redland-song-links.json and linked titles in Possibilities, Explore, Candidates and Outcomes while preserving their interpretations. Lyric pages are distinguished from released audio. Shared core rules are version 2.1, requiring direct reviewed per-song links and regression checks so future agents do not repeat this omission. The user authorised GitHub publication on this date; Git commits and the Pages run record the eventual deployed revision. Earlier local/prepared statements above describe their original review stage.

## 28 October 2026: mayoral vacancy and official-timetable watch

Council confirms receipt of Jos Mitchell’s resignation, a vacant mayoral office, a required by-election and Julie Talty continuing as Acting Mayor. Rechecked Council’s 28 October announcement, ECQ’s event list/candidate guidance and Queensland vacancy/election provisions. No event-specific polling or nomination deadline was listed at this check. The overview and People & elections pages show two inactive panels, each “Awaiting confirmation to begin”; the ordinary 2028 cycle remains separate. No estimated by-election date or candidacy is asserted. Source/date fields live in content/local/redland-election.json; the previous conditional snapshot is retained under content/local/history/. Sources & dates links the new primary references. Map geometry, statistics, other councils, historical contestants and prior source dates are unchanged. This is a focused news/process/timing update, not a full roster or site research run. Test and publication results are recorded separately in the scoped release report.

## 30 October 2026: postal-ballot request decision; timetable still unconfirmed

- Scope: Redland City mayoral vacancy event `redland-mayoral-vacancy-2026-10-28`, checked 30 October 2026 Australia/Brisbane. Council's [29 October decision](https://www.redlandscoasttoday.com.au/2026/10/council-to-seek-full-postal-vote-for-mayoral-by-election/) is to request an ECQ recommendation to the Minister for a full postal ballot. Council approved making the request, not the electoral method; the required approval processes remain pending confirmation. No poll, nomination or postal deadline is inferred.
- Rechecked the [28 October vacancy announcement](https://www.redlandscoasttoday.com.au/2026/10/council-confirms-mayoral-vacancy-following-resignation/) and [ECQ event list](https://www.ecq.qld.gov.au/elections/election-events). The vacancy and Julie Talty's acting arrangement remain confirmed; ECQ still lists no Redland event timetable. The official postal-request article was available as indexed publisher text but direct retrieval failed; that access limitation is retained in the canonical source record.
- Canonical input: `content/local/redland-election.json`; optional canonical-driven postal-request paragraph in `tools/redland_election.py`; affected generated routes are the Redland overview, People & elections, and Sources & dates. The existing `build-redland-election.py` adapter avoids rebuilding unrelated journeys/shared navigation. Both milestone dates/targets remain null and awaiting confirmation. The ordinary 2028 cycle, legislative/candidate-guidance checks, geometry, statistics, previous contests and other source periods are unchanged. The preceding 28 October entry remains the prior factual state.
- Validation: `verify-redland-election.py` passed for three pages and four inactive milestone panels, including scoped-render parity/idempotence and source links; `check-redland-clock.mjs` and `check-civic-clocks.mjs` passed. Additional renderer checks passed for optional-proposal presence/absence, escaped text and unchanged inactive targets. The full `verify-redland.py` was attempted and reached the page-review-register date parity assertion; the parent-owned review register must be reconciled before that aggregate check can pass. Browser review remains separate. Guard hashes confirmed shared navigation, the States directory and the Queensland portal were unchanged by this scoped build. No commit, push or publication was performed. Next trigger: official ECQ notice or confirmation of electoral method, polling or nominations.

## 1 November 2026 — Remove invented local Twinkles

At the owner’s request, removed all 24 invented local seeds (r01–r24), their related-record references, division cards and active discovery wording. The 19 remaining system, public-record, data and meaning connections remain; no replacement complaints or community support claims were invented. National Twinkles and earlier dated history remain unchanged. Editorial dates changed; civic source-check dates, election status and boundary data did not. Cloud-browser review and artifact hashes: [`redland-seed-removal-2026-11-01-cloud-browser.json`](../../tools/publication-qa/redland-seed-removal-2026-11-01-cloud-browser.json).

## 1 November 2026: Redland candidate announcement, not a formal nomination

Focused review of event `redland-mayoral-vacancy-2026-10-28`: verified Rowanne McKenzie’s original public Facebook announcement of her decision to nominate for Mayor, authenticated through Council’s Division 7 newsletter handle. The public browser post displayed seven hours ago at 21:20 AEST on 1 November, supporting that local date but not a precise posting time. A direct ECQ event-list check found no Redland nomination or polling timetable; Council’s 29 October postal-request notice was directly readable and says further candidate information will come from ECQ. One verified announcement is not a complete field or accepted nomination list. No party, acceptance, new vacancy or election time is inferred.

Canonical record and source URLs: `content/local/redland-election.json`; previous full record: `content/local/history/redland-election-before-2026-11-01-candidates.json`. The scoped renderer supplies overview, People & elections and Sources & dates. Both clocks remain “Awaiting confirmation to begin”. Boundaries, officeholders, prior contests, other jurisdictions and removed invented Twinkles are unchanged. The watchlist now explicitly separates primary public announcements from ECQ nominations. Validation/publication evidence is recorded in `docs/releases/2026-11-01-redland-candidate-announcement.md`.

## 2 November 2026: current album meanings and direct song links

Updated the Possibilities section against the creator's current 22-song [A Protopian Gambit](https://auraofintelligence.github.io/i-C-infinity-music-universe/albums/a-protopian-gambit/). Fourteen selected songs now carry current titles and direct lyric/video destinations. Removed Strange But True from this current selection, renamed the closing song A Conversations Review, and distinguished We Go Beyond (She Her) and We Go Beyond (He Him). Added the linked themes of Joyful Responsible Abundance, Hold the Light and Don't Try to Fix Me. The related Explore meanings use the same reviewed source register; this is not a rewrite of the national Musicverse archive.

The previous eleven-song register is retained in `content/local/history/redland-song-links-before-2026-11-02.json`. Current album source revision: `33af57aa8e6b9e67f8f02ce4375c38c0531f7d5a`; lyric pages label their current performance 30 October 2026. Meanings remain editorial readings, not new claims about clinical effects, implemented civic systems or candidate eligibility. Election records, the removed invented Twinkles, boundaries, statistics, licence and styling are unchanged. Browser and automated checks are recorded in the scoped [release review](../../docs/releases/2026-11-02-redland-album-meanings.md).


## 2026-11-08 - Focused Redland election correction

Updated the local Redland election data and three existing pages from ECQ's 5 November announcement: 12 December full postal by-election, notice and nominations opening 10 November. Five intentions are distinguished from accepted nominations, using the retained Rowanne primary source and four additional media reports. Nomination closing and postal deadlines remain unknown. Original source dates and ordinary/historical elections are preserved. Earlier data is archived in content/local/history/redland-election-before-2026-11-08.json. Publication requested without renewed tests or browser checks; no new acceptance pass is claimed. Shared Queensland/national mirror records remain follow-up. See docs/releases/2026-11-08-redland-election-correction.md for sources, scope and limits.


## 10 November 2026: Redland issued deadline and official candidate search

Confirmed noon AEST 19 November nomination deadline; no opening time inferred. Distinct postal completion/receipt deadlines and official certified-candidate search added, preserving public intentions/order and unrelated dates. Local/national source history retained. See [docs/releases/2026-11-10-redland-nomination-deadline.md](../../docs/releases/2026-11-10-redland-nomination-deadline.md). Publication and current checks are recorded there.

## 12 November 2026 · Redland mayoral candidate status

ECQ listed Melissa Millar and Gary Williamson as Independents. Liela D’Rose announced on 8 November that she is running with Animal Justice Party endorsement. Her name was absent from the ECQ register at the 12 November check. See the [scoped review](../../docs/releases/2026-11-12-redland-candidate-review.md).

## 13 November 2026 · Redland mayoral nomination

The noon ECQ register check added Brendon J Smith, Independent. Gary Williamson and Melissa Millar remain listed. See the [scoped review](../../docs/releases/2026-11-13-redland-candidate-review.md).

## 16 November 2026: verified Redland public candidacy statements

- Read three first-person public candidacy statements. Jasmine Person’s signed campaign statement is dated 9 November. Julie Talty and Don Brown gave responses in a candidate forum published 14 November. The 5 November media-report date and source are retained. The first announcement dates remain unknown.
- The Electoral Commission of Queensland’s rendered register for event 653 still showed Gary Williamson, Melissa Millar and Brendon J Smith, all Independent. Prior certification check dates and the official timetable were retained.
- [Source record](../places/sources/redland-candidate-review-2026-11-16.json)

## 16 November 2026: evening nomination check

ECQ listed Liela D’Rose (Animal Justice Party) and Don Brown, Stephen Lambourne and Claude Norval (Independent). Gary Williamson, Melissa Millar and Brendon J Smith remained listed as Independents. The prior announcement, public-statement and certification-check dates are retained. The nomination deadline remains noon AEST on 19 November.

[Source record](../places/sources/redland-candidate-review-2026-11-16-evening.json)

## 18 November 2026: ECQ nomination register

The 18 November morning ECQ check listed seven certified nominees, including Carrick Thring (Family First). Liela D’Rose’s 16 November entry was absent from the current register. Her current nomination status remains unconfirmed. Check ECQ for updates and the final ballot.

## 18 November 2026 Redland follow-up

The ECQ register for event 653 lists Jasmine Person as an Independent in the 18 November follow-up. Eight certified entries were visible. Her 5 November media report, 9 November public statement and 16 November statement check remain dated separately. Liela D’Rose’s current listing remains unconfirmed.

[Source record](../places/sources/redland-candidate-review-2026-11-18-followup.json)

## 18 November 2026 Redland noon check

The ECQ register for event 653 listed Rowanne McKenzie as an Independent at 11:57 am AEST on 18 November. Nine certified entries were visible. McKenzie’s 1 November public announcement remains dated separately. Liela D’Rose’s current listing remains unconfirmed.

[Source record](../places/sources/redland-candidate-review-2026-11-18-noon.json)

## 18 November 2026 Redland evening check

The ECQ register for event 653 listed Julie Talty and Darryl Williams as Independents at 6:15 pm AEST on 18 November. Eleven certified listings were visible. Talty’s 5 November report and 14 November public statement retain their dates. Williams was added on official nomination evidence. Liela D’Rose’s current listing remains unconfirmed.

[Source record](../places/sources/redland-candidate-review-2026-11-18-evening.json)

## 19 November 2026 final noon task, delivered late

The ECQ register for event 653 listed Kristie Lockhart for The Greens at 4:06 pm AEST on 19 November. Twelve certified listings were visible after the noon nomination cutoff. The final noon task arrived at 4:05 pm. The separate evening task remains responsible for its final dedicated check. Liela D’Rose’s current listing remains unconfirmed because no directly readable primary withdrawal statement was verified.

[Source record](../places/sources/redland-candidate-review-2026-11-19-final-noon.json)

## 13 December 2026 · Council by-election counts

Voting closed on 12 December. ECQ is counting first preferences. ECQ must receive completed postal votes by 5 pm AEST on Tuesday 22 December 2026. [Review and sources](../../docs/releases/2026-12-13-redland-counting.md).

## 15 December 2026 - Redland dated aggregate-count snapshot

Scoped 15 December 2026 review: ECQ’s statement dated 14 December reports 68,483 votes counted, about 53.82% of voters, as of “Sunday” (the preceding Sunday, 13 December, by calendar context). No clock time or timezone is printed for that snapshot. Counting continues and a declaration is expected most likely after the 22 December postal-return cutoff. No candidate tally, declaration or current-office transition was verified. The earlier approximate 69,000 ballots available on election night is retained separately; it is not the number counted. Candidate certification checks and existing timetable instants retain their original evidence. The same 14 December statement advertises hand-delivery of completed postal votes at 233 Middle St, Cleveland, on weekdays from 10 am to 2 pm. No timezone is printed for these hours and no live opening or ballot acceptance was tested.

[Review and sources](../../docs/releases/2026-12-15-redland-aggregate-count-20261215.md).

## 16 December 2026 - Redland result dataset publishes a later aggregate with no declaration

Scoped 16 December 2026 result-data review: ECQ's official Redland summary JSON, dataset lastUpdated 2026-12-16T19:49:19.886722+10:00, reports 74,974 votes counted from enrolment 127,235. The status JSON labels the count 58.93% counted. Separate published buckets report preliminary 73,845 formal and 1,129 informal, and primary 73,860 formal and 1,114 informal; both total 74,974 and are not added together. The summary has declarationCount 0 and no declarations, and the declared-candidates JSON is empty. No elected winner or current-office transition is established. The earlier 14 December statement's 68,483 counted as of Sunday 13 December, and about 69,000 ballots available on election night, remain separately dated history. November candidate-certification dates, postal-vote deadlines and assistance evidence remain unchanged.

[Review and sources](../../docs/releases/2026-12-16-redland-results-aggregate.md).

## 18 December 2026 - Redland separate count phases and declaration monitor

Scoped 18 December 2026 result-data review: ECQ's dataset lastUpdated 2026-12-18T13:09:25.992041+10:00 reports separate preliminary 91,444 formal plus 1,405 informal (92,849 total), and primary 91,461 formal plus 1,386 informal (92,847 total), from enrolment 127,235. Both published status labels are 72.97% counted; the exact percentages remain separate in the source record. These phase totals differ by two and are neither added nor presented as one total. Declaration count remains zero and both declaration arrays are empty. No winner or current-office transition is verified. The 16 December dataset and earlier statement snapshots remain dated history; candidate checks, postal deadlines and assistance evidence are unchanged.

[Review and sources](../../docs/releases/2026-12-18-redland-results-aggregate.md).

## 22 December 2026 - Redland revised count phases and declaration monitor

Scoped 22 December 2026 result-data review: ECQ's dataset lastUpdated 2026-12-22T16:59:49.759160+10:00 reports preliminary 94,403 formal plus 1,480 informal (95,883 total), and primary 92,028 formal plus 1,407 informal (93,435 total), from enrolment 127,235. The preliminary status is 75.36% counted (75.35898141234723); the primary status is 73.43% counted (73.4349825126734). These separate phase totals differ by 2,448 and are not added together. Declaration count is zero and both declaration arrays are empty. No winner or current-office transition is verified. The 18 and 16 December datasets and earlier statement snapshots remain separately dated history. Candidate records and their original checks, postal deadlines and assistance evidence remain unchanged.

[Review and sources](../../docs/releases/2026-12-22-redland-results-aggregate.md).

## 26 December 2026 - Redland declared result

Scoped 26 December 2026 review: ECQ declares Julie Kim Talty elected Mayor of Redland in a notice dated 24 December 2026. The summary dataset lastUpdated is 25 December 2026 at 00:40:32.486340 AEST and records one declaration. Preliminary and primary each report 96,858 votes, comprising 95,377 formal and 1,481 informal, from 127,235 enrolled voters; these separate phases are not added. No candidate vote tally or council current-office transition is inferred. Earlier count snapshots, original candidate certification, polling dates and postal deadlines are preserved. ECQ's home, event and media hubs returned HTTP403; the three official result-data endpoints returned HTTP200.

[Review](../../docs/releases/2026-12-26-redland-declaration.md).

## 27 December 2026 - Redland mayoral result and handover

ECQ declared Julie Kim Talty elected on 24 December 2026. Julie Talty received 21.73% of first preferences. After preferences, Talty received 25,288 votes and Melissa Millar received 24,227. Council lists Julie Talty as Mayor-elect. It plans to swear her in at a Declaration of Office ceremony in early January 2027. ECQ recorded 96,858 returned ballots from 127,235 enrolled voters (76.13% turnout). Checked 27 December 2026. The exact ceremony date and commencement in office remain unverified.

[Sources and scope](../../docs/releases/2026-12-27-mayor-redland.md).

## 27 December 2026 - A by-election for Redland City Division 6

Julie Talty’s election as Mayor triggers a by-election for the Division 6 councillor vacancy. Only eligible Division 6 voters can take part. Council and ECQ will organise the by-election in early 2027. They have yet to announce polling and nomination dates. Checked 27 December 2026. No countdown is active.

[Sources and scope](../../docs/releases/2026-12-27-division6-redland.md).
