# Election Refresh Log

Append-only. One line per jurisdiction per run: date, state, outcome, sources checked.
A "no change" line means the sources were checked and the site data still matches.

## 2026-07-14

- qld: CHANGED — Stafford by-election (held 2026-05-16) applied: Luke Richmond (Labor) retained the seat, 51.3–48.7 2PP, ~4% swing against Labor. ALP 35→36, Vacant row removed, statuses and notes updated across all layers. Sources: antonygreen.com.au/stafford-by-election-results/, results.elections.qld.gov.au/Stafford2026.
- nsw, vic, wa, sa, tas, act, nt: not checked this run (Stafford-only update).

## 2026-10-02

- vic: CHANGED — Premier Ben Carroll (sworn 28 July); Assembly 87 members plus Brunswick vacancy; Council composition refreshed from official member CSV and September chamber lists. Updated election calendar and Melbourne calendar-day handling. Added official unsimplified geometry (88 districts, eight regions), dated electorate profiles and historical-result links. Superseded May state JSON and June 2025 Council observation retained in [dated archive](archive/2026-10-02-victoria-refresh.md). Sources and exact periods recorded there. Other jurisdictions not researched in this run.

- vic numerical completion: added 96 dated VEC result records (including Mulgrave 18 November 2023, Narracan supplementary and subsequent by-elections), 440 exact Census workbook observations across 88 districts, and constituent-district Census tables for eight regions. Primary, preference-distribution, indicative 2CP and 2PP tables stay distinct. Verified the 11 August 2026 removal of Council group voting tickets; no stale one-box instructions were found in the existing Victoria material. Added current VEC instructions. No voting-centre layer is published.


### Local-file, sorting and representation follow-up

Fixed direct `file://` loading through lossless classic-script geometry payloads; no browser bypass or local server is required. Grouped the map footer into four compact link groups. Added verified alphabetical/population/area/age/rent/household-income sorting, withholding volunteering/rented-tenure percentages pending denominator verification. Seven verified fields provide 616 dated district values. Region medians are not inferred.

Added geographic/current-party colour explanations, truthful five-member Council-region compositions and keyboard-accessible current Assembly/Council seat schematics. Majority markers (45/88 and 21/40) are separate from actual voting procedure; current parties are not predictions or assumed alliances. Local-government councils remain a distinct planned next layer, documented in `content/electorates/vic-implementation.md`; no council statistics are fabricated.


### Actual local-government atlas checkpoint

Added a separate local layer for 79 municipalities and eight unincorporated areas, plus 467 source ward/electoral-area features. Profiles include verified current rosters/vacancies, Moira administration, source election-history links and 1,975 annual ABS population observations (2001–2025). Statistical geography and legal boundaries remain explicitly distinct. Added many-to-many state-electorate intersections, including disclosed source slivers/topology defects. Original geometry is preserved exactly and both added layers support direct-file loading. Finance/service figures remain unavailable after the official LGPRF download returned HTTP 403 and other reuse terms remain unchecked. No navigation redesign, commit, push or publication is included.


### 2026-10-02 — Victoria interaction, representation and source-use completion

- Fixed ward navigation alignment and All Victoria reset; desktop/mobile file/HTTP, repeat/loading/reset/deep-link/history/keyboard checks pass.
- Added separately labelled RAP/RSA statutory layers with community-led cultural source links; 16 exact geometries, 35 independent interior/overlap fixtures, complete multiple-match selection and empty-layer explanations. Native-title geometry remains source-link-only.
- Replaced party-grid chambers with official-source physical member positions (Assembly 11 August plan / current occupancy separately dated; Council graphical source retrieved 2 October). Preserved current totals, vacancy and procedural distinctions.
- Added 769 deeper public representative/administrator profiles, area/representation/election sections, explicit seasonal preferences and disclosed unverified candidate coverage; improved gold heading/link contrast.
- Verified all six map deliveries: 4,020,843 unchanged vertices, properties and rings. Numerical regression: 616 exact Census cells and 96 VEC source snapshots remain valid. Added source hashes and QA reports under `tools/vic-qa/`.
- Added human/agent-readable source-use register for the stated personal/public non-commercial purpose, including political-party/commercial/fundraising/redistribution review triggers. Verified VEC main-site CC BY terms and LGV conditional non-commercial terms; LGPRF HTTP 403 remains an access limitation. `LICENCE.md` is unchanged.
- No commit, push, deployment, external message or screenshot upload was performed. Existing May archives and older history research dates remain intact; this was not a fresh history audit.


## 2026-10-02 — Victoria election doorway and sourced candidate directory

Added `states/vic/election/index.html`, generated from `content/elections/vic-2026.json` and `tools/templates/vic-election.html` by `tools/build-vic-election.py`. Public newcomer paths connect place, candidates, standing, councils, First Peoples and Parliament. Prominent links added to the Victoria landing, atlas, shared navigation and site index; the state generator preserves the doorway.

Reconciled four research handoff parts to **482 distinct records: 408 Assembly, 75 Council, 14 affiliations**. 481 announced and one explicitly preselected; zero formal VEC nominations asserted. All records join an existing electorate. Source-domain, party, chamber, status and text filters have shareable URLs; all records remain readable without JavaScript. Atlas election panels use the same canonical candidate source. Candidate sources/raw handoff, coverage gaps and separate historical/manual-review events are preserved in `content/elections/`.

Current primary directory plus agreeing profile resolves AJP Chloe Nicolosi to Bundoora and Rachel Unicomb to Broadmeadows; conflicting pod assignments remain visible, not duplicated. Socialist Alliance affiliation is distinct from a registered ballot label; no Council ticket order or incumbent recontest is inferred. Matthew De Angelis is Sydenham. Missing coverage is not absence/withdrawal. Earlier empty-candidate checkpoint is superseded by this dated source pass.

The guide separates the passed **1 June** new-party application deadline from 4–9 November candidate nominations, with appointment, deposit, group, voting and practical source links. Later affiliation/registration and potential electoral authorisation/finance duties are distinguished. Project licence unchanged; non-commercial purpose alone does not determine electoral duties. No applications, private nominator details or money collected.

QA: file/HTTP at 1440px and 390px, all filter values, deep-link restoration, no-JS 482-card coverage, all 96 atlas candidate joins, local links, visible focus, gold headings/links, compact footer, syntax, diff checks and reproducible scoped generators. Reports in `tools/vic-qa/election-*.json`. Managed browser-extension import errors are recorded separately from zero page runtime errors. Local QA screenshots were inspected only, not published. No commit, push or deployment.


## 2026-10-02 — Distinct sibling links and external-link behaviour

Added Native Nations and clarified the existing Oceania link in shared navigation/site map. Added two distinct outbound cards to the existing Treaty Atlas and its Markdown source; no duplicate hub or new national Indigenous map. Both exact public destinations returned HTTP 200. Native Nations remains a global nation-led workbench with its own onboarding; Oceania remains regional places, relationships, political geography and shared currents. No sibling repository was edited.

`assets/external-links.js` is the shared policy loaded by `script.js` and `assets/site-nav.js`. It covers initial anchors, inserted profiles, changed hrefs and synchronous click/auxclick. External HTTP(S) links use `_blank` plus `noopener noreferrer`; same-site/relative navigation and mailto/tel/download semantics remain intact. GitHub Pages sibling repositories count as external even on the same origin. Static Victoria generators use `tools/web_link_policy.py`; foundation external-card rendering retains both rel tokens. Source/template updates survive regeneration.

QA: eight sibling-navigation runs and twenty page/protocol/viewport link audits (file/HTTP, 1440/390), thirteen hosted/file classification cases, actual sibling new-tab openings, dynamic profile links, special-link preservation, no overflow, syntax and stable map/election rebuilds. Evidence: `tools/link-qa/`. Canonical Victoria candidate data and unrelated existing work preserved; only authorised link behaviour changed. Local-only, no commit/push/deployment.


## 2026-10-02 — Candidate information first

Reordered the atlas election tab: selected area, concise election date, candidate names/parties/status/actions, then current-member context and collapsed coverage/nomination notes. Removed the visible empty status schema. Candidate names and Details open a compact native dialog; source dates and provenance are expandable, and candidate person links restore from the URL. No unavailable profile/date fields are displayed. Essential unregistered-affiliation and source-discrepancy indicators remain available.

The election directory now leads with filters and name-first cards. Coverage notes are collapsed; only populated status options are generated. Profile/source/electorate actions align across cards. Gold headings, mobile spacing and existing external-link behaviour are retained. All 482 source records and their dates/statuses are unchanged.

QA: Kew’s five named candidates, a multi-candidate Council region, a synthetic empty-coverage fixture, keyboard dialog/disclosure activation, close-focus return, candidate permalink restoration, directory filters, external links and no overflow on file/HTTP at 1440px and 390px. Reproducible build and syntax checks pass. Report: `tools/vic-qa/candidate-order-report.json`. Local screenshots inspected only. No publication.


## 2026-10-02 — Homepage Victoria card and interactive issue ticker

Added a Melbourne-calendar election countdown with non-negative election-day/post-election states and direct guide/map links. Replaced the generic ticker with source-linked issues covering Victoria, AI, data centres, superannuation, tobacco, fuel, alcohol, food, housing and insurance. Official PM&C/Industry/ATO/VEC sources checked; no tax amounts, new allegations or enacted-law claims invented. Federal topics are labelled separately from the Victorian election. ATO direct web rendering was unavailable for some pages; official indexed guidance supported the limited category-level wording. Sources: `content/home-ticker.json`; prior generic topics: `content/archive/home-ticker-before-2026-10-02.json`. Hover/focus pause, phone pause/play, reduced motion and clone keyboard exclusion added. Documentation/About/sitemap refreshed for publication.

## 3 October 2026 publication recovery

- Completed all seven approved Connected projects cards and contextual links; retained the legacy sitemap anchor and Native Nations/Oceania connections. The rejected stale link batch was not added.
- Added the reviewed project generator and shared HTML finalization so source rebuilds retain the publication footer styles and external-link policy.
- Verified 99 pages, 4,836 local links and 24 file/HTTP desktop/mobile browser cases, plus Victoria geometry, Census/election arithmetic, council integrity and reproducible 482-candidate generation. See `tools/publication-qa/recovery-report.json`. These are local validation results; deployment must be verified separately.


## 3 October 2026 — Restore original ticker topics

The prior release incorrectly replaced the original ticker when additions were requested. Restored all 23 original topic labels verbatim and in their original order, followed by all 11 added political topics (34 items total). The old strip repeated its 23 labels twice solely for animation and contained no links or factual assertions; the restored labels now link to existing P4A topic pages. No original factual correction was needed. All 11 additional topic slots remain, with one-to-three-word political topic labels. Explanations are kept in source notes and linked destinations. The mismatched Payday Super item is corrected to the super-for-housing debate; the fuel link now opens ACCC market context. The alcohol topic links to the existing Beer tax issue page; other addition destinations remain unchanged. Bragg’s official 22 September speech explicitly describes ideas rather than settled Coalition policy, so no enacted access or settled party commitment is claimed.

`content/home-ticker.json` is the complete source. `tools/build-home-ticker.py` now checks the original archived inventory before generation to prevent replacement or deletion. Hover/focus pause, pause/play, reduced-motion support and usable links remain; animation duration scales with track width to keep the longer inventory readable. Only the ticker and its maintenance evidence changed.


## 3 October 2026 — Broader political ticker topics

Preserved all 23 original labels verbatim and in order. Renamed the AI jobs addition to the user’s “Job apocalypse” and linked the workforce-transition room, as a debate label rather than an established forecast. Appended Copyright, Data sovereignty, Child safety, Mental health, Gas prices, Corporate tax, Multinational tax avoidance and Resource profits. Consolidated Grocery prices, Housing affordability, Insurance premiums and Alcohol taxes under the preserved Food, Housing, Insurance and Beer tax topics; their previous records remain in the ticker source’s consolidation notes. Final inventory: 23 originals plus 15 distinct additions, 38 labels.

Official copyright/AI, eSafety, ACCC, Treasury and OECD sources inform the new destinations and notes. The gas/resources/data-centre connection is an editorial question about public benefit, control and costs. No blanket zero-tax claim or universal overseas-price comparison is made: royalties, company income tax and PRRT are distinguished; market, period, contract basis and costs matter to gas-price comparisons. No unrelated page sections were edited.

Resource profits opens the existing Public Assets room for public-return and extraction-rights discussion. Source notes distinguish resource ownership and extraction licences from surface Crown-land tenure, and do not claim a universal public opinion.

## 16 October 2026: Redland local journey pattern and refresh trail

- redland/qld local build: added a dated reusable agent pattern at `docs/agents/local-place-pattern.md`, place build-history at `content/history/redland.md` and event-driven local refresh triggers in the watchlist. The route extends the existing States -> Queensland -> councils -> Redland journey. Canonical local sources are `content/councils/redland.json` and `content/local/redland-connections.json`; generated pages remain a static reviewed snapshot. New local maps use actual attributed raster source maps, with source-specific terms and boundary dates retained.
- This entry records implementation guidance, not a fresh verification of all Queensland state facts, a declared mayoral vacancy, an announced by-election, a personal nomination or a completed clinical/AI system. Research observations keep their own dates; the build date does not redate them. Record source checks and completed-build validation separately after those checks occur. No commit, push or publication is authorised by this entry.
- Added the requested countdown pattern to guidance: shared hub/candidate timing from `content/local/redland-election.json`; 25 March 2028 is ECQ-rule-derived and subject to regulation (ECQ election events checked 16 October 2026). AEST calendar-day arrival is distinct from poll opening. Early-voting opening/closing dates and locations need a separate official notice, with unavailable dates kept null; the conditional by-election also keeps a null date and no timer pending official announcement. Documentation records the source check supplied by the build research, not an independent recheck by the documentation step.

## 17 October 2026: sourced national raster for the council entry journey

- Added the exact Wikimedia Commons PNG rendering of PoliticsMaps' 9 March 2024 Australian states map at `assets/maps/australian-states-wikipedia.png`, with CC0 attribution, original source/API/download URLs, source and retrieval dates, dimensions and hashes in `assets/maps/australian-states-wikipedia.json`. Original file page and API metadata checked 17 October 2026; PNG signature and hash checked and the image visually inspected. This is a general orientation map, not an electoral boundary dataset. Other 16 October source checks retain their own dates. Final site build validation is not claimed by this asset check.

## 17 October 2026: Redland local first-pass validation

- Completed the local-only eight-page journey and marked entry links. Official council map acquired through the public browser after direct-download errors; exact attribution and historical enrolment caveats retained. No election, early-voting window or candidacy inferred.
- Scoped checks passed: 844 local references, 43 connected records, 24 local Twinkles, 18 dated indicators and ten map records; JavaScript syntax; AEST clock before/on/after target; synthetic early-voting window before/during/after; private form's no-script protection; exact repeat-generation identity across 15 outputs.
- Browser checked: States -> Queensland -> councils -> Redland, search/related link/no-results/reset, malformed fragment resilience, private synthetic-note download and a 390px overview inspection. Source checks remain 16 October except individually dated 17 October asset acquisitions. Individual candidate dossiers and local vote collection remain unpopulated first-pass scope. Preview runs on loopback port 8768. No publication or push.

## 17 October 2026: replace the council doorway with the requested interactive map

- Added one reusable Canvas map directly on the Queensland portal and council directory. Source: current Queensland Government administrative boundary layer, ECQ spatial guidance, snapshot checked/retrieved 17 October; catalogue updated 15 October. Raw geometry and full source-specific rights retained. All 77 councils and separate Weipa Town area are searchable/selectable.
- Implemented drag, wheel/button/keyboard zoom, pinch handling, exact polygon selection and the Redlands opening route; other local portals remain explicitly unbuilt. Kept state political research dates unchanged.
- Fixed navigation and map-control wrapping at tablet and phone widths. Source/picking review, nine independent point fixtures, native browser drag/zoom/selection/search/reset, and 680px/390px overlap/overflow checks passed. The DPR2 fixture is synthetic, not physical touch-device evidence. No commit, push or publication.

## 17 October 2026: geographic raster alignment correction

- Replaced the misleading solid-water administrative display with the official QldMap Topo PNG below transparent council boundaries. The actual physical coast and island geography comes from the map service. Both base and boundaries use EPSG:3857, with the returned raster extent rather than guessed image placement. No SVG or synthetic geography.
- Retained unchanged PNG, export JSON and exact extent, source terms, publisher copyright year and 17 October retrieval metadata. Added online zoom-specific PNG detail using the same official service plus the retained local geographic fallback. Rechecked map selection and tablet/phone fixtures after reprojection; raw and delivered geometry identity and geographic-image hash checks added. No political dates changed; local-only build continues.

## 17 October 2026: quiet map styles, Redland divisions and local Twinkle pattern

- Scope: local Queensland -> Redland -> ten division journey. Default official QldBase_Pastel PNG reduces road contrast; optional Detailed roads uses QldMap Topo. Faint roads remain in the default. Soft transparent administrative colours are navigational, with no political meaning. Retain official raster geography, actual returned extents, source terms, copyright years and separate retrieval dates.
- Reused one generic widget/renderer and the same map/search/select/inspect/open interaction through the new ten division overviews. Redland's overview keeps one interactive map; historical map images remain in Sources & data. Current official councillor links are used, and missing division statistics remain unavailable rather than inferred from council-wide ABS figures.
- Current official division layer checked/retrieved 17 October 2026. The raw 2024 source has ten polygons, ten closed rings, 7,858 coordinate pairs and SHA-256 bc2cc7ef4994b49c93f1ddafd462352538e4db63e3f7c6f1be00b06e5a24b8bf. Provenance: content/councils/redland-divisions-sources.json; 2019 determination and 2024 spatial edition remain distinct. No SVG or geometry simplification.
- Local Twinkles now follow the existing content/rooms/twinkle.html#format: one gripe, one breath, a spoken seed, with serious context underneath and the canonical quiet-care guidance and rules. Expansion guidance appended to docs/agents/local-place-pattern.md; earlier history retained.
- Documentation records implementation and supplied source checks, not an additional QA pass. The main build verification records actual checks separately. Recheck when ECQ boundaries take effect, councillor records change, division-compatible statistics appear, map terms/extent/hash change, or Twinkle format is revised. Australia/Brisbane; no unrelated political research redated, no publication or push.

## 17 October 2026: page review register, sitemap, README and shared navigation

Recorded all 19 new local page routes and six rule versions with their actual update dates/review triggers, keeping source periods separate. Linked the register from Sources & dates, sitemap, README and shared Index/footer routes. Corrected the division directory's start stamp. Replaced the sitemap file tree with readable purpose groups/search and full 177-page coverage; consolidated both legacy sitemap builders under the durable human-sitemap generator. Canonical/public parity, repeatability, scoped links and existing Victoria checks pass. Browser search/Index/register and synthetic phone/tablet overlap/overflow checks pass; evidence is under qa/redland-20261017. Refreshed source-upload preparation only; no publication.

## 17 October 2026: licence-preserving crawler discovery

Added origin-root robots.txt, sitemap.xml and voluntary llms.txt from the recent Aura Genesis pattern, with 177 public routes and 24 evidence-backed implementation dates. Search discovery and the GPTBot training opt-out are separate; original and third-party rights remain unchanged. Durable generation, exact actual-route coverage, named search exclusions, licence Windows/Git byte variants, altered-licence rejection and local HTTP responses were checked. CI and the upload allowlist include the new files; README and agent rules link maintenance notes and review triggers. Evidence: qa/redland-20261017/discovery-results.json. No commit, push, deployment or search-console submission.

## 17 October 2026: reviewed song links and publication authorisation

Linked named Redlands song references directly to the user's individual lyric/context pages in i-C-infinity-music-universe. All eleven destinations returned HTTP 200 with lyrics; the canonical link register records the check. Meanings remain in place. Shared civic rules version 2.1 require reviewed per-song destinations rather than only a general music door. GitHub publication was authorised; preserve newer remote Aura/Twinkle work alongside the prepared local journey and record the published revision through Git history and Pages deployment status.

## 17 October 2026 — Scoped election maintenance guide

Documentation update only, requested for future individual by-elections at council/ward, state/territory and federal levels. Added `docs/agents/fractal-election-updates.md` version 1.0 and linked it from `AGENTS.md`, `README.md`, `REFRESH_WITH_AN_AGENT.md` and the watchlist. The guide covers current elected members/public profiles, previous contestants by event, shared countdowns, actual replacement processes, source dates, dependency-scoped generation, sitemap/navigation/links, checks and handover. Reconciled legacy state-only/manual-mirroring/automatic-commit instructions and recorded the rule in the review register. No political facts rechecked, election dates advanced, Twinkles authored or public HTML routes changed. This entry records local documentation work; it is not an election-source review or publication claim.

Validation: watchlist JSON and seven registered rule paths parse/resolve; 53 local documentation links resolve; the readable rule register was regenerated from its canonical record. Existing discovery checks pass for 177 public routes and 24 supported last-modified dates, preserving the licence and crawler policy. Independent review checked actual adapter commands, shared-output scope and the paired human/discovery grouping procedure. Whitespace checks pass. No commit, push or deployment.

## 17 October 2026: national expansion stopped for handoff

At the user's request, stopped national acquisition/implementation because repeated Allow prompts made the session burdensome. Saved `docs/agents/national-expansion-handoff-2026-10-17.md` and separate council, state, federal/ward handoffs under `content/places/qa/`. The owned preview server was stopped; all three source agents reported no remaining owned download sessions. This is a handoff, not a completion or fresh source-review claim.

The last generated national build has1,782place pages and33directories; discovery passed for1,992public routes. Canonical source additions and shared code have changed since that build, so generated pages and final national validation/contracts remain outstanding. The last full national validation failed and is stale. The handoff records current data counts, incomplete member/ballot coverage, cached but unmerged ward/current-boundary sources, the unfinished Tasmania council parser, three erroneous Tasmania candidate-header rows, actual browser/unit checks and remaining evidence work.

Raw source pages/PDFs are local-only under `content/places/raw/`, ignored by Git and excluded from public-source packaging; normalized public facts and licensed attributed maps remain distinct. A council-script TLS fallback was removed; two affected Queensland downloads were not used for canonical facts and failed subsequent normal certificate re-verification. Preserve that audit and access restrictions. No new Twinkles, commit, push or deployment. Reading the handoff does not authorise resuming acquisition; await a resume instruction and address permission workflow first.


## 17 October 2026: national work explicitly resumed and locally reviewed

The user resumed the saved handoff after changing authorization settings. Public sources were read through supported ordinary browser/HTTP paths; no certificate warning, authentication barrier, CAPTCHA or source restriction was bypassed. The earlier stopped snapshot and failed-access audit remain historical. No new Twinkles, staging, commit, push or deployment.

The synchronized local build now has **2,080 dedicated place pages and 33 directories**, with **49 delivered map layers**. Its 5,247 representative context records and 18,314 historical contestant context records are not unique people. TAS council rosters/87 contests, WA parent/106 exactly joined ward rosters, QLD 77 independent mayors/343 parent ballot contests and repaired child links, SA leaders/222 parent ballot contests, and NT 80 historical contexts/all 336 parent nominees were integrated. State additions include independent WA/NSW Council/NT rosters, SA2026 current districts and ballots, complete TAS Council geometry and division cycles, and NT/ACT intervening results. Current office, historical nominees, vote measures, exact postal deadlines and serving/historical/future boundary editions stay distinct.

The actual full national data/rendered-record/geometry/link validation passed; a repeat full build changed zero files. Browser evidence records 21 representative shared-renderer fixture outcomes, including 390/680 CSS-pixel frames, original Queensland/Redlands Open routes, Tasmania island selection, historical Frome/current Ngadjuri/future O'Donoghue, Back, keyboard, search, shared Index and retained raster fallback. These are not 2,113 browser reviews or physical touch tests or disabled-JavaScript browser sessions. Static text navigation is checked separately. Source records and deeper civic journeys remain incomplete; see the explicit report gaps.

The original page/rule dates were preserved and a separate national implementation register added. Discovery passed for 2,290 actual public routes with 2,137 evidenced lastmod dates and unchanged licence/crawler rights. Raw original research pages/PDFs/contact directories moved or remain under ignored `content/places/raw/`, including federal originals now in `raw/federal/`. Exact licensed geometry remains public; the optional 179 MB TAS expanded duplicate is excluded while its 61.2 MB gzip preserves all points. Scoped Git attributes preserve reviewed hashes across Windows/Linux; CI checks avoid replacing saved acceptance reports. Source-specific rights and live source gaps remain explicit.

See [the resumed report](../docs/releases/2026-10-17-national-expansion-resumed.md), [final build review](places/qa/final-build-review.json), [national validation](places/qa/national-validation.json), [actual browser review](places/qa/browser-review.json), and [the national implementation register](history/national-place-review-register-2026-10-17.json). This records the local implementation snapshot and its limits; publication remains separate.

Final scoped acceptance: all 2,081 registered contracts passed (2,080 new structural route/identity declarations plus the existing Redlands contract). The actual public-only copy also passed the national validator with saved evidence unchanged; its freshness guard checked 2,228 mandatory public artifacts and separately recorded 830 intentionally absent local-only originals. No remote workflow was run. Upload preparation has its own external manifest, outside this checkout.


## 17 October 2026: correct national directory styling after user review

The user screenshot exposed a visible failure missed by the earlier smoke review: national directory H2s inherited the global cinematic size/stretch/case, while `overflow-wrap:anywhere` split state names into oversized fragments. This was an implementation and visual-review mistake. Applied the original state-card Archivo scale/title case, normal name wrapping, original panel/width/radius tokens and the actual self-hosted mono font token. The global style guide, canonical people/events and exact geometry were unchanged.

Fresh browser evidence checks eight actual shared-style fixtures, including all eight national card titles after fonts settle at 390, 680 and 1200 CSS px, a long ward, council person/clock styling, TAS search/select/Open and shared Index. No broken heading words, page overflow or measured map-control overlap in those samples. The default full national structural/source validation passed again. Prior evidence and the earlier upload snapshot remain historical; corrected contracts and the separate typography-corrected package bind the current bytes. Broader per-place source, physical touch and accessibility gaps remain explicit.

After the typography correction, all 2,081 registered contracts passed again with zero failures, binding 3,058 national artifacts and 15 fresh browser artifacts. The corrected public-source package is prepared separately under `national-expansion-2026-10-17-typography-corrected`; its external manifest records the actual archive integrity result. No staging, commit, push or deployment.


## 17 October 2026: restore the original shared Index hierarchy

The user identified council/electorate navigation overtaking Start here and the original thematic navigation. Restored the six primary themes first in 01–06 order: Start here, The spark, The system, The ground game, Culture, States and territories. The original Start here destinations and unrelated Key policy ideas data remain. Council, electorate and Redlands discovery now sits inside States and the deeper state/map pages. Link lists start collapsed in a responsive grid; native summaries open each list, search reveals matching links, and clearing the search restores the previous expanded groups. Original site font and colour conventions remain.

Removed the Redland generator's shared-navigation prepend logic. The implementation workflow ran it after this change and verified identical shared-navigation bytes before and after. Updated the root and national-place agent rules to preserve this hierarchy on future scoped builds. Canonical source facts, event dates, geometry and the earlier coverage gaps remain unchanged; this is not a new political source review.

The full national validator passed again with 1,002,502 assertions and 3,058 bound artifacts. Fresh navigation browser review and actual fixture/path counts, current contract acceptance and preparation of `G:\GithubLocal-PC\_upload-ready\national-expansion-2026-10-17-navigation-corrected` are pending at this documentation step. Earlier typography/browser/contract/package results above remain dated history and do not certify this correction. Record the actual final checks and external archive manifest when they finish. No stage, commit, push, deployment or remote workflow.


### Navigation correction: completed browser and discovery checks

Fresh navigation browser review passed exactly ten fixtures across four HTML paths: home, national places, legacy Redlands and the navigation fixture. Responsive frames used 390, 680 and 1200 CSS px; all six primary themes were visible together at 1280 × 720 after fonts and transitions settled. Keyboard navigation, search/no-results/clear, Escape and the deeper Redlands link passed. Evidence is `content/places/qa/browser-review.json`; screenshots are `nav-original-order-desktop.png`, `nav-original-order-390.png`, `nav-original-order-680.png` and `nav-original-order-1200.png` in the same QA directory. This is a shared-navigation sample, not physical-device, screen-reader or per-place source acceptance.

Fresh discovery passed 2,290 public pages and 2,137 evidenced lastmod dates. Redlands validation passed 19 pages, 1,526 local references, 43 records, 24 existing Twinkles, ten maps and 18 indicators; no new Twinkles were created. Current contract acceptance and the new navigation-corrected package/archive manifest remain pending. Earlier pending-at-documentation wording above records that earlier step; these actual results supersede its browser/discovery placeholders without advancing any political source dates. No stage, commit, push, deployment or remote workflow.


### Navigation correction: final contract acceptance and external package manifest

All 2,081 registered contracts passed with zero failures: 2,080 structural route/identity contracts and the existing legacy Redlands contract. Freshness bound 3,058 national artifacts and 13 browser artifacts; the declarations checked 2,100 routes and 177,871 local references. Contract generation took 34.380 seconds and verification took 409.848 seconds. The ten-fixture/four-path navigation browser review and discovery checks recorded above are complete; the earlier pending-at-step contract/browser wording remains historical.

Packaging outcome authority is the adjacent external JSON manifest for `G:\GithubLocal-PC\_upload-ready\national-expansion-2026-10-17-navigation-corrected`. It records the actual preparation/archive outcome, included-path hashes and byte verification outside the source tree, avoiding self-referential archive hashes. Package status is external-manifest; this source log does not claim package PASS. Earlier typography/resumed bundles remain superseded historical snapshots. Political source gaps and dates are preserved. No stage, commit, push, deployment or remote workflow.


## 17 October 2026: put the human ideas at the Start here front door

The user rejected a mechanically restored but sparse Start list and asked us to choose the ideas that carry the site's purpose. Chose nine direct entries in order: Aura Genesis Protocol, Truth Engine, Musicverse, C-Hour & Braided Economy, Worker mutuals, Web3 Sensorium, Sovereignty Stack, Purple Synthesis and Cyber-Republic Simulator. Start here opens by default; six major-theme shortcut buttons stay above it, with seven bearings links including the civic pathway below. Council/electorate/Redlands discovery remains inside States. Existing font, colour and panel tokens remain. The choice follows the original homepage/civic-pathway journey through stories, meaning, trust, care and possible futures; it is not a claim that the literal historical Start list held these nine links.

Updated maintenance rules to preserve this conceptual front door and the existing deeper navigation. New national, browser and contract checks are pending; the preceding completed navigation review and its 2,081-contract PASS remain archived history under `content/places/qa/pre-start-here-correction-2026-10-17/`. Target output is `G:\GithubLocal-PC\_upload-ready\national-expansion-2026-10-17-start-here-corrected`; its adjacent external manifest records the actual packaging/archive/byte-verification outcome outside source. No package PASS is claimed. Source gaps, source dates, earlier records and publication limits are preserved. No code or QA changes are claimed by this documentation step; no stage, commit, push or deployment.


### Start here correction: completed national and browser review

Final-byte national validation passed 1,002,502 assertions with 3,058 bound artifacts. Fresh browser review passed exactly nine fixtures across eight tested HTML paths with 17 browser fingerprints. It verified all nine ideas visible at 1280 × 720; direct Genesis, Truth Engine and Musicverse journeys with Start breadcrumbs; keyboard theme-shortcut and first-idea navigation; search/no-results/clear; States jump, Escape and reopening at the Start here top; 390/680/1200 CSS-pixel frames; and home, national places, rabbit-hole policy and legacy Redlands contexts. Evidence is `content/places/qa/browser-review.json`, with `nav-start-here-desktop.png`, `nav-start-here-390.png`, `nav-start-here-680.png` and `nav-start-here-1200.png`. This remains a shared-interface sample, not physical-device or full per-place source acceptance.

Maintenance rules now require each Index reopen to return to Start here at the top. Earlier pending national/browser wording records the prior documentation step and is superseded by these actual results. Current contract acceptance remains pending. The start-here-corrected output keeps external-manifest packaging outcome authority; no package PASS, source-date advance, stage, commit, push or deployment is claimed.


### Start here correction: final current contracts and discovery

All 2,081 current contracts passed with zero failures: 2,080 structural route/identity declarations plus the existing legacy Redlands contract. Freshness bound 3,058 national artifacts and 17 browser artifacts; the declarations checked 2,100 routes and 177,871 local references. Contract generation took 33.182 seconds and verification 411.617 seconds, with 444.801 seconds total reported elapsed time. Fresh discovery passed 2,290 public routes and 2,137 evidenced lastmod dates. The final-byte national PASS and nine-fixture/eight-path browser review recorded above are complete; earlier pending-at-step wording remains chronological history.

Package status remains external-manifest for `G:\GithubLocal-PC\_upload-ready\national-expansion-2026-10-17-start-here-corrected`. The adjacent external manifest is the authority for the actual preparation/archive outcome, included-path hashes and byte verification outside source. This source log claims no package PASS or archive SHA before creation. Earlier source/civic-journey gaps and dated reviews remain intact. No stage, commit, push, deployment or remote workflow.


## 17 October 2026: remove repeated shared navigation destinations

The user identified too much repetition in navigation. Removed the seven-link Key policy ideas category and ten repeated System/Culture links, including the civic-pathway duplicate: 154 entries become 137 entries with 137 unique destinations. The nine Start ideas, six original themes, default-open Start, shortcut/bearings behavior and original style/layout tokens remain. Each destination has one category home; Legal RAG stays in System and the meaningful Victoria query lens is preserved. The rabbit-hole policy generator removes its legacy Key navigation marker without reinserting a category; KEY still supplies policy cards and homepage links.

The actual homepage audit passed 137/137 uniqueness and six footer categories with no Key group. Full current national validation, browser acceptance and contracts are pending. The preceding completed Start here results remain archived under `content/places/qa/pre-nav-deduplication-2026-10-17/`; they do not certify the latest source cleanup. Target is `G:\GithubLocal-PC\_upload-ready\national-expansion-2026-10-17-nav-deduplicated`, with adjacent external-manifest authority for the actual package/archive/byte-verification outcome. No package PASS is claimed. Earlier gaps, dates and chronological reviews remain intact; no stage, commit, push or deployment.


### Navigation source cleanup: fresh national and focused browser checks

Fresh national validation passed 1,002,502 assertions and 3,058 artifacts. Focused browser review passed five fixtures across three HTML paths (home, places through the frame and the navigation fixture), bound by nine fingerprints. It checked 137/137 unique destinations; retained chosen nine and six themes; System 40/Culture five distinct pages; retained Legal RAG; single core title entries in search; keyboard first-idea navigation; and no overflow at 390 CSS px. Evidence is `content/places/qa/browser-review.json` and `nav-deduplicated-desktop.png`. Truth Engine full-text search also returns a distinct UAP Twinkle whose description mentions it; this is relevant search coverage, not a repeated menu destination or a claim of one total result.

No CSS or event-handler change, repeated broader browser review or repeated Redlands review is claimed. The earlier Start review remains archived. This supersedes the previous pending national/browser step; current contracts remain pending. Packaging outcome remains external-manifest authority for the nav-deduplicated output, with no package PASS claimed. Source dates/gaps and publication limits remain unchanged.


## 18 October 2026: final navigation-deduplication contract acceptance

Final acceptance completed at **00:05:22 Australia/Brisbane on 18 October 2026** (`2026-10-18T00:05:22+10:00`; `2026-10-17T14:05:22Z`). All 2,081 contracts passed with zero failures, bound to 3,058 national artifacts and nine browser artifacts; 2,100 declared routes and 177,871 local references. Generation took 33.400 seconds, verification 408.147 seconds and total reported elapsed time 441.548 seconds. Fresh discovery passed 2,290 public routes and 2,137 evidenced lastmod dates. The prior 17 October pending-at-step entries remain chronological history. Implementation, source and focused browser dates remain 17 October; no fresh source currentness or repeated broader browser/Redlands review is implied.

Package outcome authority remains the adjacent external manifest for `G:\GithubLocal-PC\_upload-ready\national-expansion-2026-10-17-nav-deduplicated`. The directory date is the implementation phase label; actual `preparedAt` may be 18 October and is recorded by that external manifest with the actual archive outcome, path hashes and byte verification. This source log claims no package PASS or archive SHA before creation. Source/civic-journey gaps, earlier review records and publication limits remain intact. No stage, commit, push, deployment or remote workflow.


## 18 October 2026: delete the misleading Culture navigation category

The user explicitly rejected the Culture category and chose deletion. Removed its shared Index section, shortcut and footer entry. The five remaining themes, numbered 01–05, are Start here, The spark, The system, The ground game and States and territories; the nine Start ideas stay unchanged. The Index now has 132 unique destinations. Five specialist pages remain on their existing Genesis clinical/political/fiction paths, with no relocation, new topic or Musicverse edit. No Culture placeholder or broad multicultural-coverage claim is added. The base shortcut grid uses five columns with existing style tokens. Readable sitemap label becomes Origins, music and imagination, preserving its group id/routes/membership.

Current national validation, actual browser acceptance/fixture counts, contracts and rebuilt discovery checks are pending. The preceding completed review remains archived under `content/places/qa/pre-culture-removal-2026-10-18/`; its 18 October 00:05:22 contract completion and older source/browser dates are preserved. Package outcome authority is the adjacent external manifest for `G:\GithubLocal-PC\_upload-ready\national-expansion-2026-10-18-culture-removed`, outside source. No package PASS or archive SHA is claimed before creation. Earlier gaps and dated history remain intact; no stage, commit, push or deployment.


### Culture category deletion: completed browser and discovery checks

Actual browser review passed seven fixtures across six tested HTML paths with 12 exact-byte fingerprints. Views were native 1280 × 720, the user's 678 × 884 viewport and a real 390 CSS-pixel frame. Checks confirmed five categories/no Culture, 132 unique destinations, unchanged nine Start ideas, all five existing specialist links on Genesis, an actual clinical-page click/breadcrumb, States shortcut 05, and the precise Origins, music and imagination sitemap label with its 18 October date. Evidence is `content/places/qa/browser-review.json` (SHA-256 `627ca42c865e600db4b7c9905a45a6b97931e4698241b9dfa7bf5a643dfe3be3`) and `nav-no-culture-desktop.png`. This is sampled browser acceptance, not physical-device or complete per-place review.

Fresh discovery passed 2,290 public routes and 2,137 evidenced dates. These results supersede the earlier pending browser/discovery step; current national validation and contracts remain pending. Packaging retains external-manifest outcome authority at the 18 October culture-removed target, without a package PASS or archive SHA claim. Political source dates, earlier history and stated gaps remain unchanged.


### Culture category deletion: completed fresh national validation

Fresh national validation passed at `2026-10-18T01:54:30+10:00` in 111.261 seconds: 1,002,502 assertions, zero errors/warnings, 3,058 artifacts and 1,265 retained source hashes across 2,113 pages/2,080 places. The saved 646,636-byte report is `content/places/qa/national-validation.json`, SHA-256 `6c72ffd15887ae65897906cba4784b54cce03a94f04d47ef11a4742748ca3159`. Browser and discovery passes are recorded above. This supersedes the preceding pending-national step; current contracts remain pending and the actual package/archive outcome is left to the adjacent external manifest. No package PASS or archive SHA is claimed.


### Culture category deletion: final contract acceptance at 02:02:02 Brisbane

Final current acceptance passed at `2026-10-18T02:02:02+10:00` (`2026-10-17T16:02:02Z`): all 2,081 contracts, comprising 2,080 national structural declarations and one legacy contract, with zero failures. Freshness bound 3,058 national and 12 browser artifacts, with zero errors/absences. Declarations checked 2,100 routes and 177,871 local references. Generation took 33.454 seconds, verification 399.833 seconds and total reported elapsed time 433.289 seconds. The saved 1,238-byte report is `content/places/qa/contract-validation.json`, SHA-256 `1f48bf1c98ddb68d96b47877352a04fcb6702f1ddae2cc3a68e1c3c47921d350`. National, seven-fixture browser and discovery passes are recorded above; prior pending-at-step text remains chronological history.

Packaging still uses the adjacent external manifest for `G:\GithubLocal-PC\_upload-ready\national-expansion-2026-10-18-culture-removed` as the authority for actual preparation/archive outcome, hashes and byte verification outside source. This documentation does not claim package PASS or an archive SHA before creation. Underlying political source dates, scoped gaps and prior completed reviews remain intact. No stage, commit, push, deployment or remote workflow.


## 18 October 2026: balanced Australia footer with eight state/territory portals

The user's final clarification replaces the interim Queensland-priority plan: the right footer is Australia, with exactly one portal for each of all eight states/territories. The States section uses an explicit STATES-derived footer list rather than its first six Index entries. Removed repeated state chips and excluded Minjerribah, Olympics and specialist Victoria links from that footer column. The full Index remains five themes/132 unique destinations/nine Start ideas, with existing state specialist links untouched. Only shared JavaScript changes; no new or reinvented Queensland topic pages.

Current national validation, actual browser fixture/path counts, contracts and discovery checks are pending. Completed Culture-removal acceptance is archived under `content/places/qa/pre-queensland-footer-2026-10-18/`; its prior dates/results remain historical. Package outcome authority is the adjacent external manifest for `G:\GithubLocal-PC\_upload-ready\national-expansion-2026-10-18-australia-footer`, outside source. No package PASS/archive SHA is claimed. Preserve earlier source dates, scoped gaps and chronology. No stage, commit, push or deployment.

## 23 October 2026: recovered national expansion publication review

Luke explicitly authorised focused publication. The original dirty checkout and later wiki work remain intact; publication is prepared in an isolated checkout of verified remote main 6e924cc. Existing source observations and the intentional absence of new grassroots Twinkles remain unchanged.

Fresh national validation passed 1,001,438 assertions across 2,080 places, 33 directories and 49 lossless map layers. Discovery passed 2,290 public routes and 2,137 evidenced lastmod dates. Victoria, Redlands, geometry, compressed-loader and clock checks passed. The actual sampled Chromium review covers five scenarios across six delivered HTML paths, including responsive directories, Index/footer behavior and council/state/federal maps.

The final complete contract run passed all 2,081 contracts with zero failures at 2026-10-23T11:49:38+10:00, after correcting only two stale shared-navigation pins identified in the preceding legacy Redlands declaration. The final rebuild changed zero files. Exact staged blob bytes match all 2,223 required national/browser evidence artifacts. Forty-two unrelated line-ending-only changes were excluded.

Seven expanded GeoJSON duplicates, totalling 348,541,152 bytes, remain local; exact gzip equality preserves every coordinate/ring/feature while keeping the public tree below Pages' 1 GB limit. No politician, candidate, event date or result was invented. Source/current-office/history and deeper-journey gaps remain documented. See docs/releases/2026-10-23-national-expansion-publication.md and the linked actual reports. This entry records local review before push; GitHub commit/workflow history and the publication handover establish the subsequent remote/deployment outcome.

### 23 October: cross-platform sitemap correction after deployment

Initial national commit a3057c1 deployed successfully; 18 live paths matched exact committed bytes. GitHub's civic workflow passed national validation, every contract and Redlands, then detected different bytes between the human sitemap source and public copy after Linux checkout. Windows text-mode writes combined with differing Git newline filters caused this portability defect.

The sitemap generator now writes one explicit UTF-8 byte string to both mirrors. Fresh discovery passes and the exact staged Git blobs match at 545,363 bytes. All national/browser evidence fingerprints remain unchanged and pass verification. This correction changes newline delivery only; political facts, dates, map geometry and coverage gaps remain unchanged. Its subsequent GitHub checks and Pages deployment require separate verification.


## 23 October 2026 — civic map navigation

Made the national map open state/territory electorate maps directly, moved map choices before state summaries, added reciprocal state/council/federal routes and compact phone controls, and removed public clone/tailoring/setup text. Political records, boundaries, source dates, licence and grassroots Twinkle exclusion are unchanged. Browser review: all eight phone entries/maps, WA layer/selection/Open/Back/Forward, ACT real local arrangements, NT tablet/desktop and federal return choices. See `docs/releases/2026-10-23-civic-navigation.md` and the dated QA files for actual validation and remaining limits. Publication outcome is recorded by GitHub commit and deployment history.


## 23 October 2026 — scoped state research refresh

Latest review is distinct from source publication, event, current-office and historical dates. The prior state snapshots are retained in `content/history/state-research-before-2026-10-23.json`; four official-source review manifests document successful reads, denied targets and partial coverage. No new grassroots Twinkles or geometry changes.

- ACT: 25 MLAs reconciled; summary10Labor/8Liberal/4Green/3independent; former Greens confidence-and-supply arrangement ended. June Kurrajong countback retained; formal declaration5June clarified. Redistribution suggestions close3Nov, comments4–17Nov; current geometry retained. Federal profiles inaccessible.
- NSW: Scruby/Pittwater corrects old named independent list; Govind elected15Oct to Council casual vacancy, resolving41/42roster gap. This is not a public by-election. Cobar28Nov; CoffsHarbour/HuntersHillSouth12Dec polls added; named roster removals remain follow-up after denied resignation reads.
- NT: September roster confirms17CLP/6Labor/2independent; Johnston identity join corrected toJustineDavis, Paech retained inGwoja. Mulka12Sep results already detailed and now in overview; Nightcliff official support retained. NTEC current-election index lists none. Milngin failed nomination round still no replacement date; local/federal review partial.
- QLD: 20Oct official roster confirms unchanged93party totals; Stafford result percentages retainJulycheck. TablelandsMayorKevinCardew, vacantDiv1 and TownsvilleDiv1MichelleHobson verified independently. Tablelands postal completion31Oct18:00, receipt10Nov17:00Brisbane; separate past mayoral/councillor polls preserved. Other local/federal records partial.
- SA: CurrentHA feed(lastupdated22May) verifiesALP33/IND5 includingSpeakerNatCook; historicalALPballot unchanged. Council summary alignsretained17OctON3/FamilyFirst1roster; freshcompleteLCAPI403. Final2026elected-orderCSV unchanged; council postalclose7Apr2027 17:00Adelaide rechecked; old404resultslink replaced.
- TAS: Currentofficial35MHA/15MLC lists checked; HelenBurnetIndependent and CaseyHiscuttIndependent. Huon/Rosevears countcompleted12May. Unsupportedexact2029House/May2027Council polls removed; no invented replacementdates. Ordinarycouncilpostalreceipt27Oct14:00Hobart(13:00Brisbane); individualcouncil/federalcoveragepartial.
- VIC: All127currentmembers/electorates/partiesmatchofficialCSV; Brunswickvacancyretained. CandidateHelpernowavailable; state nominations4Nov09:00–9Nov12:00Melbourne, poll28Nov. Sevennamedcouncileventshistory/processadded, includingOctoberBeale/Lockwood/Briarsresults andKinglakenominations27Octnoon/postalclose4Dec18:00. Candidatecampaign/legalchecksretainolderdates.
- WA: SecretHarbour29Augby-election/9Sepdeclaration added separately;16ballotnamesretainacceptedaffiliations andfinal2CPmeasure. DecemberCarnarvon/Coolgardie/Esperanceextraordinarypostalclose3Dec18:00Perth;Septemberaggregatecouncildeclarationsaddedwithwinner/rostergaps. Statepartyoverviewalignsretained17Octroster;freshParliament403, no blanketfreshcurrent-rosterclaim.

Integration and generators completed; validation, browser, staged evidence and publication outcomes are recorded in the release note and actual QA/GitHub reports. No earlier PASS is treated as acceptance of these new facts.

### 23 October 2026 - Layered council directories

At Luke's request, replace flattened statewide inventories with existing council, ward/division and detail pages. Victoria formerly listed 531 records (79 councils, eight unincorporated areas, 444 children). Apply council-first lists across all eight jurisdictions, separately label exceptional areas, preserve ACT/NT arrangements and all map layers, and retain child/parent links. No additional factual research or new pages is implied by this navigation correction. Validation/publication recorded with the state-research release.

### 23 October 2026 - Your Relevance private questionnaire

Adapt the completed source at australian-law-2012-lukes-relevance commit 97b523a9253f968dfe901b144cea8c32a52a9ed4, with attribution and retained licence. Twelve optional sections create an editable research brief; add explicit council/ward, state/territory and federal context and separate existing map links. Source observations, historical/future area identities and the earlier count reports remain unchanged. No answer upload, backend, political scoring, actual membership or electoral enrolment is added. Device saving is opt-in under a separate P4A key. Native rebuild/reset confirmation acceptance remains untested because approval to replace or clear synthetic QA data was not given; no alternative route is used. Functional/mobile review and publication outcomes are recorded in the questionnaire release/evidence.

## 28 October 2026 — Redland City mayoral vacancy

Scope: existing Redlands overview, People & elections and Sources & dates; news, process and polling/nomination countdown status only. Council confirms vacancy and a required by-election; ECQ event dates remain unannounced in the checked event listing. Canonical timing: content/local/redland-election.json, event redland-mayoral-vacancy-2026-10-28. Earlier conditional record retained. No national roster/geometry refresh or pending directory-cleanup publication. See docs/releases/2026-10-28-redland-mayoral-vacancy.md for sources, update instructions and actual validation/publication status.

## 29 October 2026 (Brisbane) — Capricornia future retirement announcement

User request received 28 October UTC. Michelle Landry's official announcement of 23 October says she will not recontest at the next federal election and intends to serve until then. Current Parliamentary Handbook API confirms PHID249764 in the current Parliament for Capricornia. Scoped canonical record: content/places/federal.json, federal-house-157. Existing member card/source list updated; 2025 results, boundaries and unannounced future election remain unchanged. No successor, new candidate, vacancy or by-election clock inferred. The prior place record and minimal verification facts are retained under content/places/history/ and sources/. Repository/source checks replace a new browser trial under the user's requested workflow; no personal browser used. See docs/releases/2026-10-29-capricornia-retirement.md for source/access details and actual publication handoff. Unrelated directory, seating and G: work untouched.

## 2026-10-29 — daily national election-notice review (Australia/Brisbane)

- VIC: CHANGED — Kinglake Ward's Jordyn Princi declared elected unopposed 28 October, 10am AEDT; no December vote. Reconciled existing event and current role, preserving prior timetable/history. State 28 November poll and 9 November noon AEDT nomination close reverified; no speculative candidates.
- TAS: CHANGED — all 29 council postal elections closed 27 October at 2pm AEDT; counting began 28 October at 9am. Progressive results, not a statewide final declaration. Individual winners/current offices not inferred.
- NSW: CHANGED — Cobar nominations closed 28 October noon AEDT; 28 November poll remains published. Paul Amos's Coffs Harbour resignation effective 14 October reconciled against the confirmed 12 December by-election. Coffs Harbour/Hunters Hill dates and 13 March 2027 state poll reverified.
- WA: CHANGED — removed resigned current-role entries for Simon Robinson (effective 9 October) and Gemma Johnston (August; exact day not confirmed). Bridgetown replacement process/date awaits WAEC advice; no poll assumed. Existing 3 December Carnarvon/Coolgardie/Esperance postal timetable retained; Carnarvon unopposed wards are not additional polls.
- QLD: NO MATERIAL CHANGE — Tablelands Division 1 postal completion 31 October 6pm AEST and receipt 10 November 5pm retained. Redland mayoral election and nomination countdowns remain “Awaiting confirmation to begin”; no official timetable located.
- SA: NO MATERIAL CHANGE — council receipt deadline 7 April 2027 5pm ACST and January/February ACDT enrolment/nomination milestones reverified; no additional supplementary poll found in inspected hubs.
- ACT: NO MATERIAL CHANGE — 21 October 2028 Assembly poll reverified. Redistribution milestones are administrative; the Rattenbury vacancy was already filled by countback, not a future poll.
- NT: NO MATERIAL CHANGE — NTEC homepage reports no current election. Mulka September election is past; no new future poll verified. August 2028 Assembly/August 2029 local-government months do not establish exact polling countdowns.
- Federal: NO MATERIAL CHANGE — AEC event/media review found no new future federal poll. The 26 October Farrer item concerns disclosure, not a new election. Capricornia future retirement remains distinct from an effective vacancy.
- Coverage: official AEC and all eight commission hubs/notices plus targeted parliament/council/government notices; not an exhaustive crawl of every council or gazette. Source links and scoped facts are in `content/places/sources/election-review-2026-10-29.json` and existing canonical event sources. APH homepage/House media returned403; direct Redland release access blocked (official index available); NTEC16September declaration timed out and inconsistent Milingimbi/Milngin label was not propagated. WA individual event-detail endpoints were empty, so WAEC22October notice and council corroboration were used; non-WAEC council coverage remains incomplete. Cobar snapshot lagged nomination close, so no ballot/outcome inferred. TAS individual declarations not checked. These gaps preclude exhaustive national vacancy assurance.

## 2026-10-30 — scoped election-notice reconciliation (Australia/Brisbane)

This entry supersedes the current-status conclusions of the 29 October entry where noted; that earlier check remains historical evidence. It does not certify a new exhaustive national vacancy audit.

- NSW: CHANGED — NSWEC's 29 October Cobar declaration elects Barry Knight unopposed; no vote is required and the earlier 28 November poll is superseded. Council minutes independently establish Harley Toomey's resignation effective 9 September. Hunters Hill's dated official news index confirms Marc Lane's immediate resignation on 15 October; his current-role entry is removed. Coffs Harbour and Hunters Hill South Ward polls remain 12 December, with nominations closing 11 November noon AEDT. Other councillors retain their earlier checks; no accepted ballot is inferred.
- QLD: CHANGED — Redland's 28 October mayoral vacancy and Julie Talty's acting arrangement are reconciled across the affected records. Council's 29 October decision is a request for a full postal ballot, subject to electoral approvals, not an approved method or timetable. ECQ polling and nomination dates remain unconfirmed; both targets are null and awaiting confirmation. The ordinary 2028 cycle remains separate.
- NT: CHANGED — Victoria Daly's direct official article confirms the Milngin Ward vacancy and a replacement by-election being arranged, with timetable awaiting NTEC. Conflicting indexed December dates are excluded. The failed August zero-nomination round remains historical and separate from the new pending event. No effective vacancy day, nominee or poll date is inferred.
- RETAINED 29 OCTOBER CHANGES — Kinglake unopposed declaration; 29 Tasmanian council events closed/counting with no inferred individual results/current office; Coffs Harbour, Bridgetown-Greenbushes and Esperance resignation corrections. Their actual source-check dates remain 29 October. Bridgetown's replacement process/date and Tasmanian individual declarations still need separate review. Unrelated state/federal records and geometry are not refreshed.
- Evidence/history: exact source references and event IDs are in [the 30 October release record](../docs/releases/2026-10-30-election-notices.md), `content/places/sources/election-review-2026-10-30.json` and the retained 29 October manifest. Council/ward histories preserve all 40 changed baseline records. Missing pre-29 October state overview snapshots were recovered exactly from baseline `923db63` on 30 October, with that reconstruction date explicitly labelled; prior NSW/QLD intermediate snapshots and older histories remain intact.
- Validation/delivery: intermediate read-only national validation reported 2,080 canonical places, 2,113 generated pages, 4,465 events and 18,382 contestants; these figures await the final rerun after corrections/regeneration. Focused Redland/VIC/clock tests and snapshot/mirror checks passed at their intermediate review points, not final aggregate acceptance. Cloud HTTP preview now works and fresh actual browser QA is underway. Final validation, browser evidence, contract/discovery reconciliation and publication remain pending; no final PASS or live-success claim is made.
- Access/coverage: Hunters Hill's detailed resignation page returned 403, but its dated official index was available. Redland's postal-request article was available through indexed official-publisher text while direct retrieval failed. Milngin's directly read article gives no confirmed timetable. The earlier scan's access gaps and incomplete individual council/roster coverage remain explicit; failed access is not a no-change result. Next triggers are official Redland/Milngin timetable notices, NSW accepted ballots, Tasmanian declarations and WA replacement-process/results notices.


### 30 October cloud validation follow-through

The cloud-only HTTP preview now passes focused actual-browser review at400/683/1191CSSpx (narrow400 uses ordinary zoom/window sizing, not a physical phone). Redland waiting clocks, Cobar completion, Milngin failed/pending separation, Talty role, state summaries and navigation were observed. Final national data validation passes2080places/4465events/18382contestants; all2081 scoped contracts pass. Prior snapshots and browser evidence are retained. Publication/CI/live verification remain separate pending steps; see `docs/releases/2026-10-30-election-notices.md` for scope and source-access gaps.

## 2026-10-31 — nine-commission election-notice review (Australia/Brisbane)

Checked 30 October UTC / 31 October Brisbane. Bounded official AEC and eight state/territory commission hub review with targeted notices; not exhaustive vacancy, gazette, minutes or individual-roster certification.

- **VIC changed:** Knox confirms Peter Lockwood's immediate 29 October resignation, Baird Ward vacancy and a required VEC by-election. Timetable and nomination dates remain unconfirmed.
- **NSW changed:** David Harris will not recontest Wyong at the 13 March 2027 election, but remains MP and continues ministerial duties until then. No current vacancy or by-election inferred. Earlier Cobar/December council events unchanged.
- **TAS changed:** TEC's 30 October update confirms all mayoral and most deputy mayoral counts complete; councillor outcomes mix final and provisional results. No individual winners/current offices, statewide final declaration or completion date inferred.
- **QLD retained:** Tablelands Division 1 completion 31 October 6 pm AEST and receipt 10 November 5 pm AEST; deadlines not elapsed at review. Redland postal request is not approval; timetable remains unknown.
- **WA retained:** 3 December 6 pm AWST contested extraordinary polls; Carnarvon Coral Bay/Plantation unopposed positions distinct. Bridgetown replacement process and timetable still await advice.
- **SA retained:** Supplementary-election list readable, no new material change found; April 2027 council timetable unchanged.
- **ACT retained:** Rattenbury vacancy already filled by Vassarotti countback; 3 November redistribution deadline is not a poll.
- **NT retained:** Current-election hub reports none; Milngin failed zero-nomination round and pending replacement remain separate, with no new date verified.
- **Federal retained:** No new future poll or vacancy found in targeted AEC/APH checks; Farrer May election and October disclosure item are not new polls.
- **Coverage gaps:** APH individual profile 403; Queensland Gazette PDFs not inspected; ACT reminder article cache miss with homepage available; differing crawl ages; TEC individual result tables not exposed. Vision6 release was read through direct retrieval after web-reader failure. NSW's announced maintenance was upcoming, not a failed check. No failed access is converted into no-change assurance.
- **Implementation:** prior state/council/ward records archived; scoped canonical facts and affected state summaries/mirror updated, with narrow HTML dependency substitutions because PowerShell is unavailable. Unrelated dates, geometry, officeholders and historical ballots preserved. State parity/syntax and scoped checks pass; current-run aggregate acceptance/publication remains separate. See [31 October release note](../docs/releases/2026-10-31-election-notices.md) for source links, exact scope and integration status.
- **Prior delivery correction:** the retained 30 October `final-retention-report.json` establishes commit `d83e0020240e1de649982557f2933667d547b361` published, successful civic CI/Pages and 56/56 live-file matches at 09:37:01 UTC. Earlier pending prose is historical. This does not establish publication of the current 31 October edits.
- **Final local acceptance:** all 18 aggregate checks and 2,081 registered contracts pass. Actual cloud-browser review covers 11 named pages and narrow navigation. Publication requires the exact remote commit, successful CI/Pages and live-byte match; local acceptance alone is not delivery.

## 2026-11-01 — nine-commission election-notice review (Australia/Brisbane)

Reviewed 31 October UTC / 1 November Brisbane. Bounded AEC and eight state/territory commission hub review with targeted notices, not exhaustive national vacancy, council, gazette or individual-result certification.

- **QLD changed:** Tablelands Division 1 postal completion elapsed at 31 October 6 pm AEST; receipt remains open until 10 November 5 pm. No declaration or new officeholder inferred. Redland timetable remains unconfirmed.
- **NSW changed:** Hunters Hill's 20 October Council election notice expressly dates the resignation to 14 October. This corrects the earlier 15 October publication-date interpretation; the 12 December South Ward election remains unchanged.
- **TAS changed:** TEC's 31 October 10:30 pm AEDT update says the final two deputy-mayor elections completed; councillor counting adjourned and resumes 2 November. Some councillor results are final, but individual outcomes/current offices and statewide completion are not certified here.
- **NT changed:** Directly retrieved Victoria Daly Council article confirms the Milngin replacement election on 3 December, nominations 9–20 November (noon close), early/mobile voting from 23 November, early close 2 December 6 pm, polling 3 December 8 am–6 pm and scheduled declaration 17 December, all Australia/Darwin. Failed August nominations remain separate. NTEC's 6 October hub still says no current elections; this source lag remains explicit. No candidate or vacancy-effective day inferred.
- **Other review outcomes:** No additional material change established for VEC, WAEC, ECSA, ACT or AEC within the inspected scope. Baird/Bridgetown replacement dates remain unresolved; ACT recount history and next-election retirement announcements are not new polls or current vacancies.
- **History/evidence:** `content/places/sources/election-review-2026-11-01.json` records the four findings; `content/places/history/councils-events-before-2026-11-01.json` retains prior records. Earlier dated reviews remain historical, including the superseded Milngin unconfirmed-date and Hunters Hill date interpretations. All nine review links and detailed limits are in [the 1 November release note](../docs/releases/2026-11-01-election-notices.md).
- **Gaps:** NSWEC homepage maintenance/deep-page freshness differences; APH profile 403; Council Elections SA timeout; empty WAEC Carnarvon detail extraction; uncertified individual TEC tables; ACT reminder-detail cache miss; NTEC Mulka declaration-detail timeout. Milngin direct HTTP succeeded after web-reader timeouts. Two 30 October NT gazettes were inspected, not an exhaustive gazette series. No failed access or roster absence establishes no change or a vacancy.
- **Implementation/delivery:** local scoped reconciliation only. Nine focused clock checks pass; the current run's 18 aggregate checks, registered contracts and actual-browser review remain pending. No publication, CI, deployment or live-verification success is claimed by this entry.

- **Final local acceptance for 1 November:** 18 aggregate checks, 2,081 registered contracts and 9 focused exact-clock checks pass. Actual cloud-browser review covered 13 named pages with narrow/desktop visual samples and Milngin search/Open/Back. Fake Redlands Twinkle removal remains byte-for-byte unchanged. Publication still requires exact commit, CI/Pages and live verification; local acceptance is not delivery.

- **Dependency correction before publication:** the first staging attempt was rejected before execution because the NSW summary still carried the superseded 15 October effective date. Corrected the NSW source and all active summary mirrors to 14 October resignation / 15 October notice publication; retained original historic evidence explicitly as superseded records. Renewed NSW browser checks expand the current fixture to 15 named pages; structural and contract evidence is regenerated before retry.

## 1 November 2026: focused Victorian candidate announcement update

Added the Australian Democrats' 12 announced Council candidates across six regions from their [official 27 October announcement](https://vic.democrats.org.au/posts/meet-our-candidates-for-the-2026-victorian-election/), checked 1 November. Counts are 495 records, 408 Assembly and 87 Council across 15 affiliations. This is not a full candidate audit or VEC nomination list. The 2 October baseline and all other records' source dates remain unchanged. Exact previous canonical data is recoverable in `content/archive/vic-candidates-before-2026-11-01.json`. Directory and atlas data dependants are rebuilt, with changed data-script cache versions.

Current primary confirmation of the reported Matthew Collins withdrawal and Grant Hutchinson/Toby Wooldridge Croydon change remains unresolved: Liberal profile returned 404 and API retrieval was unavailable; existing announcements are not silently converted to verified withdrawals or nominations. These source gaps require follow-up. Verification and publication results are recorded in the scoped release report.

The Liberal-authorised [Our Plan candidate directory](https://ourplan.au/find-your-candidate/) subsequently confirmed Toby Wooldridge listed for Croydon. Added as announced, checked 1 November, with announcement date unknown because the footer carries an older date. Hutchinson's old announcement remains explicitly disputed; an absence or replacement listing is not presented as a primary withdrawal notice. Total: 495 records, 408 Assembly and 87 Council.

## 1 November 2026: Redland candidate announcement, not a formal nomination

Focused review of event `redland-mayoral-vacancy-2026-10-28`: verified Rowanne McKenzie’s original public Facebook announcement of her decision to nominate for Mayor, authenticated through Council’s Division 7 newsletter handle. The public browser post displayed seven hours ago at 21:20 AEST on 1 November, supporting that local date but not a precise posting time. A direct ECQ event-list check found no Redland nomination or polling timetable; Council’s 29 October postal-request notice was directly readable and says further candidate information will come from ECQ. One verified announcement is not a complete field or accepted nomination list. No party, acceptance, new vacancy or election time is inferred.

Canonical record and source URLs: `content/local/redland-election.json`; previous full record: `content/local/history/redland-election-before-2026-11-01-candidates.json`. The scoped renderer supplies overview, People & elections and Sources & dates. Both clocks remain “Awaiting confirmation to begin”. Boundaries, officeholders, prior contests, other jurisdictions and removed invented Twinkles are unchanged. The watchlist now explicitly separates primary public announcements from ECQ nominations. Validation/publication evidence is recorded in `docs/releases/2026-11-01-redland-candidate-announcement.md`.

## 2 November 2026: national election and vacancy review

- **AEC:** no new future federal by-election or current vacancy established; next-election retirement remains distinct. APH profile access gap retained.
- **ECQ / Redland:** Tablelands receipt deadline unchanged; no declaration verified. No Redland official timetable or accepted nomination found. Original Council-authenticated Rowanne McKenzie public announcement re-read in cloud browser, still an intention to nominate. Existing local record and waiting clocks unchanged; invented Twinkles remain removed.
- **NSWEC:** published Coffs Harbour and Hunters Hill nomination periods begin 2 November and close 11 November noon AEDT; no opening hour invented. Walcha Council confirms Adam Iuston resignation effective 23 October and a by-election with timetable awaited. Corrected Council-confirmed leadership roles; 29/30 September selection-date discrepancy retained, exact start omitted. Maintenance/freshness limits recorded.
- **VEC:** state nomination dates unchanged; Kinglake uncontested and Baird timetable unresolved. Gannawarra mayor-only resignation and internal replacement roles reconciled, with Garner Smith remaining councillor. No public poll inferred.
- **WAEC:** December polls and Bridgetown uncertainty unchanged. Irwin Berecz resignation effective 21 September and Coffey backfill acceptance recorded, declaration completion unverified. Merredin Manning resignation effective 10 March and current Atkinson appointment/roster reconciled; no new election implied.
- **ECSA:** key-dates source now readable, retained April 2027 council timetable unchanged. No new supplementary election established within inspected hubs.
- **TEC:** latest inspected 31 October banner unchanged; no fresh confirmation of resumed or completed councillor counts. Individual results remain unverified.
- **Elections ACT:** current-term vacancy register unchanged within review; completed recount remains historical, no new poll inferred.
- **NTEC:** Council Milngin timetable directly reconfirmed, stale 6 October commission hub and Mulka detail timeout disclosed.

Sources, preserved history, canonical inputs, dependants and limitations are in [the scoped release report](../docs/releases/2026-11-02-election-notices.md) and `content/places/sources/election-review-2026-11-02.json`. This is not exhaustive national roster/gazette certification. Actual validation and delivery remain pending at this entry.

2 November acceptance: all 18 aggregate checks and 2,081 registered place contracts passed. Actual focused cloud-browser review and independent factual diff review completed; role source IDs match their supporting completed-selection/current-roster evidence. Publication remains subject to exact remote/CI/Pages/live verification, not inferred from local checks.

## 2026-11-03 — delivery receipt for the 2 November review

- Combined whole-site audit, six-council corrections and late TEC status were deployed in `de9f158b7bc7ca4ea3c8237944cf2dafa9e8f644` at 2026-11-02T14:43:53Z (3 November, Australia/Brisbane). This supersedes earlier pending-delivery statements for that retained work, not its original source-check dates. Exact CI/Pages succeeded; 285 targeted live files matched and separate browser journeys passed. See [publication evidence](history/site-publications.json) and [the delivery receipt](history/site-publications/2026-11-03-de9f158b.json). This metadata receipt and README alignment are not a fresh national or whole-site factual review.


## 3 November 2026 - election and vacancy review

Nine commission hubs and targeted official notices checked. Corrected Carnarvon's historical roster to commissioner-led administration and Coffs Harbour's confirmed nomination opening hour; preserved prior records, unconfirmed clocks, unrelated dates and whole-site audit date. Source and candidate-review gaps remain explicit. [Scoped report](../docs/releases/2026-11-03-election-notices.md) and [source review](places/sources/election-review-2026-11-03.json). Local checks passed, including equivalent memory-bounded national validation and all 2,081 contracts. Exact-commit CI/Pages/live publication remains pending; last verified publication remains 87168c0c.

- Delivery blocked at 04:55 UTC: connector rejected the national-validation artifact upload pending explicit destination/payload approval. Validated snapshot and uploaded-object receipts retained; no commit/ref update, CI/Pages deployment or live-success claim. See the scoped report.

- The user explicitly approved the remaining validation/data uploads and publication; the single authorised retry succeeded. Publication resumed without changing source-check dates. Exact-commit CI/Pages/live checks remain pending.

- Verified delivery: `f81dbaa6700230794ca8617929d1c4c3a576780e` at 2026-11-03T05:08:41Z; matching original CI/Pages succeeded and 6 scoped live browser page checks passed; bulk byte checks unavailable. [Receipt](history/site-publications/2026-11-03-f81dbaa6.json). This later metadata entry is not a new factual review.

## 5 November 2026 - local national-validation maintenance draft

Prepared an isolated tooling fix from remote main `00e4f9b56dbcddbd69830a34a8f959a24fe7eba7` for repeated shared-evidence contract churn and national validation memory use. No election/event facts, source check dates, delivered pages/assets, saved browser evidence, QA reports or checked-in place contracts were refreshed. The separate pending election/publication work was not changed. This is a maintenance scope with no election event ID or new live source review.

Eighteen new regressions, nine existing date tests, the contract-cache check and changed Python syntax passed. Full national structural validation with source hashes and `--no-write` passed 999,177 assertions, 49 geometry layers, 2,113 pages and 2,080 places in 169.295 seconds after correcting an isolated Windows checkout byte-conversion issue using the original Git blob, without changing its reviewed hash. The shared-reference migration remains pending real evidence review; no push, merge, publication or deployment occurred. See [the repair report](../docs/releases/2026-11-05-national-validation-repair.md), [measurement record](../docs/releases/2026-11-05-national-validation-repair.json) and [migration instructions](../docs/agents/national-validation-maintenance.md). Next trigger: reconcile the reviewed implementation with then-current main and complete the deliberate evidence migration before publication.

Approved continuation on 5 November: completed content-based mutation guards and interruption detection; all 27 focused tests pass. Migrated exactly 2,080 national contracts in the isolated clone. All 2,081 aggregate contracts, four representative standalone cases and all 28 Civic workflow commands pass before publication. A real builder rerun changed neither bytes nor mtimes across 2,082 outputs. The original November 3 browser report is byte-identical, with 11/11 national and 31/31 legacy fingerprints matching. Canonical election facts, source/browser dates, geometry and delivered pages/assets remain unchanged; the separate November 4 factual work and dirty user checkout remain untouched. [Current acceptance and scope](../docs/releases/2026-11-05-national-validation-repair.md) and [aggregate receipt](places/qa/contract-validation.json) supersede the draft's pending-migration state. Exact remote, CI/Pages and live publication outcomes are verified separately after the authorised push.


## 2026-11-08 - Focused Redland election correction

Updated the local Redland election data and three existing pages from ECQ's 5 November announcement: 12 December full postal by-election, notice and nominations opening 10 November. Five intentions are distinguished from accepted nominations, using the retained Rowanne primary source and four additional media reports. Nomination closing and postal deadlines remain unknown. Original source dates and ordinary/historical elections are preserved. Earlier data is archived in content/local/history/redland-election-before-2026-11-08.json. Publication requested without renewed tests or browser checks; no new acceptance pass is claimed. Shared Queensland/national mirror records remain follow-up. See docs/releases/2026-11-08-redland-election-correction.md for sources, scope and limits.

## 9 November 2026: scoped recovery and publication sequencing

Recovered 38 prepared council-record changes and reconciled affected state summaries. Retained exact 7 November evidence/history and clearly labelled bounded 9 November rechecks without changing unrelated source dates. Confirmed Knox, Palmerston, Tenterfield and Victoria Plains notices; candidate intentions/nomination receipts remain distinct from accepted nominations. See `docs/releases/2026-11-09-publication-workflow-reset.md` and `content/places/sources/election-recovery-recheck-2026-11-09.json` for exact sources and gaps.

Explicit publication mode now defers saved browser evidence until confirmed live deployment while retaining source/data/build/civic checks and default strict acceptance. Browser checks use the cloud only. This log records prepared implementation, not a claim that local work is live. Exact remote/deployment and post-live browser results remain separate.

Publication verified 9 November: content commit `953d238211af11870562edd761636ba7b96fe44b` deployed at 2026-11-09T07:45:46Z. Four scoped served files exactly match validated bytes. Storage CI passed; civic CI and cloud-only post-live browser review were pending when this receipt was prepared. See `content/history/site-publications.json`. This receipt does not renew factual source dates.

Requested Redland presentation follow-up: candidate cards now display Jasmine, Julie, Rowanne, Don, Gary, with official Julie/Rowanne profile links and supplied Julie/Jasmine campaign links. Campaign sites could not be independently accessed; link-review limits are recorded in canonical election data and the dated report. Current Division 3 name encoding corrected to Paul Gollé from his official Council profile; historical ballot spelling unchanged. Source and nomination dates remain unchanged. Publication/live checks are recorded separately.


## 10 November 2026: Redland issued deadline and official candidate search

Confirmed noon AEST 19 November nomination deadline; no opening time inferred. Distinct postal completion/receipt deadlines and official certified-candidate search added, preserving public intentions/order and unrelated dates. Local/national source history retained. See [docs/releases/2026-11-10-redland-nomination-deadline.md](../docs/releases/2026-11-10-redland-nomination-deadline.md). Publication and current checks are recorded there.

## 12 November 2026 · Redland mayoral candidate status

The rendered ECQ register listed Melissa Millar and Gary Williamson as Independent. Liela D’Rose’s 8 November statement announces Animal Justice Party endorsement. Her name was absent from the register when checked. See the [scoped report](../docs/releases/2026-11-12-redland-candidate-review.md) and [source observations](../content/places/sources/redland-candidate-review-2026-11-12.json).

## 13 November 2026 · Redland mayoral nomination

The noon ECQ register check added Brendon J Smith, Independent. Gary Williamson and Melissa Millar remain listed. See the [scoped review](../docs/releases/2026-11-13-redland-candidate-review.md).

## 13 November 2026 · Tablelands Division 1 result

ECQ declared Gregory Kevin English elected. Tablelands Council separately confirms he took office on 11 November. The council and division retain the October poll and November postal receipt deadline. The Queensland election summary links the declared result. [Source observations](places/sources/tablelands-division-1-review-2026-11-13.json).

## 13 November 2026 · Kempsey Shire Council by-election

Kempsey Shire Council reported Noel Selby’s resignation effective 4 November and confirmed a one-seat by-election for Saturday 16 January 2027. Council’s current directory lists eight officeholders, including Deputy Mayor Arthur Bain. The countdown uses the Sydney calendar date. Nomination deadlines and voting hours await an official timetable. [Scoped review](../docs/releases/2026-11-13-nsw-kempsey-election-review.md).

## 13 November 2026 · Gingin councillor vacancy

The Shire confirms Jason Weeks resigned effective 3 November. The public record now shows the vacancy, with the replacement process and timetable awaiting confirmation. [Scoped review](../docs/releases/2026-11-13-gingin-vacancy.md).

## 13 November 2026 · Bridgetown-Greenbushes extraordinary election arrangements

The 5 November special meeting agenda says an extraordinary election is required and records Electoral Commissioner approval for 18 March 2027 as the date to be considered by Council. A council resolution fixing the date and method was not verified. The public notice and agenda give different resignation dates, which remain attributed. The election countdown stays inactive. [Scoped review](../docs/releases/2026-11-13-bridgetown-greenbushes-vacancy.md).

## 13 November 2026 · Victorian state election

The Victorian Electoral Commission published 1,037 nominations on 10 November: 734 for the Legislative Assembly and 303 for the Legislative Council. Nominations closed at noon AEDT on 9 November. The VEC directory gives the ballot order for every district and region. The 495 P4A announcement and preselection records remain dated source observations. Early voting in Victoria runs 18–27 November, 9 am–6 pm, with centres closed on Sunday 22 November. Election day voting is 28 November, 8 am–6 pm AEDT. [Scoped review](../docs/releases/2026-11-13-vic-official-nominations.md).

## 13 November 2026 · City of Coffs Harbour Council by-election

City of Coffs Harbour Council by-election: Nominations closed at noon AEDT on 11 November. NSWEC published 5 candidates in the 12 November ballot draw order. Voting remains scheduled for 12 December, 8 am to 6 pm AEDT. Postal vote receipt closes 29 December at 6 pm AEDT. [Scoped review](../docs/releases/2026-11-13-nsw-coffs-election-review.md).

## 13 November 2026 · Hunter’s Hill Council South Ward by-election

Hunter’s Hill Council South Ward by-election: Nominations closed at noon AEDT on 11 November. NSWEC published 4 candidates in the 12 November ballot draw order. Voting remains scheduled for 12 December, 8 am to 6 pm AEDT. Postal vote receipt closes 29 December at 6 pm AEDT. [Scoped review](../docs/releases/2026-11-13-nsw-hunters-hill-election-review.md).

## 13 November 2026 · Hobart City Council

The City directory lists Charles Wooley as Lord Mayor and eight other councillors. All three TEC ballot results are recorded, along with the 3 November certificate issue date. Ben Lohberger won the deputy ballot without winning a councillor seat. Councillors will fill the office. [Scoped review](../docs/releases/2026-11-13-hobart-council-election-review.md).

## 14 November 2026 — Carnarvon extraordinary election nominations

Carnarvon’s Shire publishes nominees for President (3), Town Ward (10 for 4 seats) and Gascoyne/Minilya Ward (2). It identifies Mark Young (Coral Bay, term expiry 2029) and Paul Shain (Plantation, term expiry 2027) as elected unopposed. The Commissioner continues until the new council first meets. Checked 14 November.

## 14 November 2026 · Milngin Ward supplementary by-election

NTEC’s 9 November notice confirms nominations are open and close at noon ACST on 20 November. Overseas postal vote applications close at 6 pm ACST on 29 November and local applications at 6 pm ACST on 1 December. The separate completed ballot receipt deadline remains noon ACST on 16 December. [Scoped review](../docs/releases/2026-11-14-milngin-nomination-review.md).

## 14 November 2026 · Gingin vacancy agenda

Jason Weeks, elected in October 2023, resigned as councillor effective 3 November 2026. The 17 November meeting agenda (pages 7–9) says the Electoral Commissioner approved allowing the vacancy to remain until the 2027 ordinary election. Officers recommend that Council note the approval and resolve to leave the position unfilled until that election. The Council decision and any replacement timetable await confirmation. [Scoped review](../docs/releases/2026-11-14-gingin-vacancy-agenda.md).

## 14 November 2026 · King Island Council election

Andrea Bowden and Saverina Stella won the two contested councillor seats after five councillors were elected unopposed. Sarina Laidler won the mayoral ballot and Ian Allan won the deputy mayoral ballot. King Island Council’s 10 November notice gives six declarations of office, including Sarina Laidler as Mayor and Ian Allan as Deputy Mayor. David Bowden was elected, and the notice says he had yet to make his declaration. The prior TEC roster is archived. [Scoped review](../docs/releases/2026-11-14-king-island-council-election-review.md).

## 14 November 2026 · Tasman Council election

Alan John Hull won the contested councillor seat after six councillors were elected unopposed. Rod MacDonald won the mayoral ballot and Steve McQueeney won the deputy mayoral ballot. The Council’s published directory still shows its pre-election membership, including Maria Stacey as Deputy Mayor. The July 2026 TEC roster is archived. The 2026 election results below give the elected names; current declarations of office remain unverified. [Scoped review](../docs/releases/2026-11-14-tasman-council-election-review.md).

## 15 November 2026 · Esperance Town Ward nominations

Esperance Town Ward: the Shire lists four nominees for one vacancy. Official nomination profiles give the ballot-paper names Wayne Halliday, Michael Hart, David Kinyai Mureithi and Dale Piercey. Names are listed here by surname. Ballot order has not been verified. Postal ballots must reach the returning officer by 6 pm AWST on Thursday 3 December.

## 15 November 2026 · Coolgardie extraordinary election nominations

Coolgardie’s Shire publishes three candidates for one district councillor position with a term ending 16 October 2027. Nominations closed 20 October at 4 pm AWST. Completed postal voting packages must arrive by 6 pm AWST on 3 December. Checked 15 November. [Scoped review](../docs/releases/2026-11-15-coolgardie-nominations.md).

## 2026-11-16

- qld: CHANGED — Verified first-person Redland candidacy statements from Jasmine Person, Julie Talty and Don Brown. ECQ event 653 continued to list the same three certified candidates. [Source record](places/sources/redland-candidate-review-2026-11-16.json).

- qld: CHANGED — Redland City mayoral by-election. The 5 pm Brisbane check found four additional ECQ-certified nominees: Liela D’Rose, Don Brown, Stephen Lambourne and Claude Norval. [Source record](places/sources/redland-candidate-review-2026-11-16-evening.json).

## 16 November 2026 · Walcha Council by-election date endorsement

Adam Iuston resigned effective 23 October 2026. Walcha Council’s 28 October draft minutes record a unanimous decision endorsing the NSW Electoral Commission’s preferred by-election date of Saturday 16 January 2027. An issued electoral timetable, nomination dates and polling hours remain unverified.

## 2026-11-18

The 18 November morning ECQ check listed seven certified nominees, including Carrick Thring (Family First). Liela D’Rose’s 16 November entry was absent from the current register. Her current nomination status remains unconfirmed. Check ECQ for updates and the final ballot.

## 18 November 2026 · Derwent Valley Council recount

The Tasmanian Electoral Commission says Michelle Dracoulis resigned as councillor on 16 November 2026. Unsuccessful candidates from the ordinary election have until noon AEDT on Monday 30 November to consent to the recount. The exact recount time and result are pending.

- qld: CHANGED — 18 November follow-up. ECQ certified Jasmine Person as an Independent. The earlier Carrick Thring listing and Liela D’Rose’s unconfirmed current status are retained. [Source record](places/sources/redland-candidate-review-2026-11-18-followup.json).

- qld: CHANGED — 18 November noon check. ECQ listed Rowanne McKenzie as an Independent. Liela D’Rose’s current listing remains unconfirmed. [Source record](places/sources/redland-candidate-review-2026-11-18-noon.json).

- qld: CHANGED — 18 November evening check. ECQ listed Julie Talty and Darryl Williams as Independents. Liela D’Rose’s current listing remains unconfirmed. [Source record](places/sources/redland-candidate-review-2026-11-18-evening.json).

## 18 November 2026 · Victoria state election postal voting

Added sourced postal-application, postal return and receipt cutoffs, plus the VEC how-to-vote card and counting references. [Scoped review](../docs/releases/2026-11-18-victoria-postal-voting.md).

- VEC’s Baird Ward postal timetable now records ballot-pack mail-out from 18 January. Its 18 November enrolment reminder confirms the existing 25 November cutoff. [Scoped review](../docs/releases/2026-11-18-knox-baird-mailout.md).

- Recorded Barry Knight’s official Independent ballot affiliation for the 2026 Cobar by-election. The 29 October unopposed declaration remains the election outcome. [Scoped review](../docs/releases/2026-11-18-cobar-ballot-affiliation.md).

- qld: CHANGED — The ECQ register for event 653 listed Kristie Lockhart for The Greens at 4:06 pm AEST on 19 November. Twelve certified listings were visible after the noon nomination cutoff. The final noon task arrived at 4:05 pm. The separate evening task remains responsible for its final dedicated check. Liela D’Rose’s current listing remains unconfirmed because no directly readable primary withdrawal statement was verified. [Scoped review](../docs/releases/2026-11-19-redland-lockhart-nomination.md).

## 19 November 2026 · Victorian state election official notices

Added the VEC’s 19 November Richmond early-voting statement and WAEC’s Perth voting venue for the Victorian state election. [Scoped review](../docs/releases/2026-11-19-victoria-election-notices.md). The earlier candidate snapshot and official ballot records retain their original check dates.

## 20 November 2026 · Redland current candidate list

Separated twelve ECQ-certified candidates from the earlier Liela D’Rose record; preserved source dates and nomination history. [Scoped review](../docs/releases/2026-11-20-redland-current-candidate-list.md).

## 20 November 2026 · Victorian how-to-vote card registration

The VEC expressly confirms registration closed at noon AEDT on 20 November. Updated the existing timeline entry, retaining its deadline, all candidate records and unrelated source dates. [Scoped review](../docs/releases/2026-11-20-victoria-card-registration.md).

## 20 November 2026 · Milngin published nomination cutoff

The NTEC timetable's noon ACST nomination cutoff on 20 November has passed. The latest candidate declaration awaits direct verification. [Scoped review](../docs/releases/2026-11-20-milngin-cutoff.md).

## 20 November 2026 - Walcha by-election date confirmation

- nsw: CHANGED - 20 November scoped Walcha date check: NSWEC now publishes 16 January 2027 as the by-election date following Adam Iuston’s 23 October resignation. Nomination deadlines and polling hours remain unverified. [Scoped review](../docs/releases/2026-11-20-walcha-date-confirmation.md).

## 20 November 2026 - Tenterfield by-election date confirmation

- nsw: CHANGED - 20 November scoped Tenterfield A Ward date check: NSWEC now publishes a one-councillor by-election on 16 January 2027 following Gregory Purcell’s resignation effective 31 October. Nomination deadlines and polling hours remain unverified. [Scoped review](../docs/releases/2026-11-20-tenterfield-date-confirmation.md).

## 20 November 2026 · Derby-West Kimberley Council roster

Reconciled Derby-West Kimberley's nine current Council roster entries and individual official profiles. Lachie Carracher is listed and Eliot Money is absent. The deputy's name is Kerrissa O'Meara. The April court declaration facts retain their historical enrolled names, term allocations and backfill order. The full 2025 contestant ballot remains unreconciled. [Scoped review](../docs/releases/2026-11-20-derby-west-kimberley-roster.md).

## 20 November 2026 · South Australian periodic council timetable

Added the published 2027 SA periodic council timetable to 66 already confirmed ordinary events. Rolls close on 4 January at 5 pm. Nominations run from 26 January to 9 February at noon. Ballot packs are mailed from 11 to 17 March, and voting closes on 7 April at 5 pm. The newly recorded timetable entries retain null timezones. [Scoped review](../docs/releases/2026-11-20-sa-periodic-council-timetable.md).

## 20 November 2026 · Bridgetown-Greenbushes extraordinary election

Confirmed Bridgetown-Greenbushes' 18 March 2027 extraordinary election and postal method from adopted Council resolution SCM 182-26/27. The date is calendar-day precision in Perth; the detailed timetable awaits official notices. [Scoped review](../docs/releases/2026-11-20-bridgetown-greenbushes-election-confirmed.md).

## 21 November 2026 · Milngin declared nominees and voting openings

NTEC’s directly readable current list and declaration now confirm two nominees for one vacancy. This resolves the 20 November candidate-verification gap. Early voting starts 30 November at 8:30 am, distinct from mobile voting on 23 November at 9 am. Earlier closing/application/receipt and ACST evidence is retained separately from new dispatch rows. [Scoped review](../docs/releases/2026-11-21-milngin-candidates.md).

## 22 November 2026 · Kempsey non-residential-roll application deadline

Council gives 6 pm on 7 December for application forms for its two non-residential rolls only. This is separate from general enrolment or nominations; no timezone or precise new countdown is inferred. Existing poll date, roster and history remain unchanged. [Scoped review](../docs/releases/2026-11-22-kempsey-non-residential-roll.md).

## 28 November 2026 · Victoria counting

Recorded the VEC-confirmed counting phase and separate provisional chamber results, closing future-tense voting copy. No winner, roster or candidate recheck inferred. [Scoped review](../docs/releases/2026-11-28-victoria-counting.md).

## 28 November 2026 - Milngin early-voting close

Two official NTEC HTML sources give Darwin early voting from 30 November to 2 December, 8:30 am to 4 pm. The council and actual ward events correct the 2 December close from 6 pm to 4 pm. A conflicting 23 November opening in the updated summary timetable remains explicit; the detailed-source 30 November opening is retained. Candidate dates, historical events, officeholders, other deadline instants and earlier timezone provenance are preserved. [Scoped review](../docs/releases/2026-11-28-milngin-voting-hours.md). Publication and browser outcomes remain separately recorded.

## 28 November 2026 · Gingin vacancy decision

Published 17 November minutes confirm the unanimous decision to leave the vacancy unfilled until the 2027 ordinary election. No exact polling day or replacement member inferred. [Scoped review](../docs/releases/2026-11-28-gingin-vacancy-decision.md).

## 28 November 2026 - Kempsey Shire Council by-election timetable

Recorded NSWEC's detailed timetable: nominations open 7 December and close 16 December at noon; rolls close 7 December at 6 pm. Early voting and postal deadlines are shown in the event and matching state summary. Printed times retain null timezone; the existing date-only Sydney clock and earlier source dates are preserved. [Scoped review](../docs/releases/2026-11-28-kempsey-timetable.md).

## 28 November 2026 - Walcha Council by-election timetable

Recorded NSWEC's detailed timetable: nominations open 7 December and close 16 December at noon; rolls close 7 December at 6 pm. Early voting and postal deadlines are shown in the event and matching state summary. Printed times retain null timezone; the existing date-only Sydney clock and earlier source dates are preserved. [Scoped review](../docs/releases/2026-11-28-walcha-timetable.md).

## 28 November 2026 - Tenterfield Shire Council (A Ward) by-election timetable

Recorded NSWEC's detailed timetable: nominations open 7 December and close 16 December at noon; rolls close 7 December at 6 pm. Early voting and postal deadlines are shown in the event and matching state summary. Printed times retain null timezone; the existing date-only Sydney clock and earlier source dates are preserved. [Scoped review](../docs/releases/2026-11-28-tenterfield-timetable.md).

## 29 November 2026 - VEC Morwell ballot-paper statement

Added the VEC statement about 21 incorrectly issued papers to the Victoria election guide. It reports the incident and official response without inferring ballot treatment, a winner or an office change. [Scoped review](../docs/releases/2026-11-29-vic-morwell-notice.md).

## 29 November 2026 - Tasmania Senate resignation and replacement-status gap

Corrected the Tasmania Senate serving list after the Parliamentary Handbook verified that Jonathon Duniam's service ended on 25 November. His exact earlier record is archived; the other eleven named records retain their earlier check dates. An explicit replacement-status placeholder does not assert that a seat is currently empty. Formal replacement selection and present service remain unverified. No House-style by-election or countdown was created. [Scoped review](../docs/releases/2026-11-29-tas-senate-replacement.md).

## 30 November 2026 - Milngin Nauiyu remote voting

Recorded NTEC's published Nauiyu - Council office sessions for 1 December 11:30 am-3:30 pm and 2 December 8:30 am-noon in both current Milngin event records and the NT summary. Literal new session times retain null timezone; no new precise countdown is created. The current official copy was crawled today and marked updated 27 November; ordinary native requests returned 403. Darwin hours, the summary opening-date conflict, general mobile commencement, candidate observation dates and all existing milestone instants are preserved. [Scoped review](../docs/releases/2026-11-30-milngin-remote-voting.md). Build, validation, publication and browser outcomes remain separately recorded.

## 30 November 2026 · Derwent Valley recount conducted

The TEC reports that a Derwent Valley Council councillor recount was conducted on 30 November 2026. Its opened vacancy page reports no current local government vacancies. The named recount outcome and current officeholder have not been verified in this collection. Earlier vacancy/consent records are archived exactly. No winner, present empty seat, exact hour or complete roster is inferred; other source dates and historical ballots are preserved.

[TEC homepage](https://www.tec.tas.gov.au/) · [Scoped review](../docs/releases/2026-11-30-derwent-valley-recount.md) · [Prior records](places/history/derwent-valley-before-2026-11-30.json).

## 1 December 2026 · Derwent Valley recount result

The TEC's 30 November 2026 release confirms Melinda Pearce elected councillor in the Derwent Valley recount, with eleven eligible candidates consenting. The recount followed Michelle Dracoulis's resignation on 16 November 2026. Pearce was elected to serve until the 2030 ordinary elections; no exact future polling day is inferred. Current office and complete current membership remain unverified in this collection. The eleven named contestants retain the abstract's column order. Source/candidate checks are dated 1 December; the announcement and recount result remain dated 30 November. Earlier consent timing, null public polling fields, ordinary elections and rosters are preserved.

[TEC result release](https://app4.vision6.com.au/em/message/email/view.php?a=58639&id=1755474&k=ouRUVubNa8ekKr16_9nyduKody4ePiAhhZN78o1eNlw) · [Recount abstract](https://www.tec.tas.gov.au/local-government/Recounts/Results/2026/DER-recount-261130.pdf) · [Scoped review](../docs/releases/2026-12-01-derwent-valley-result.md) · [Prior records](places/history/derwent-valley-before-2026-12-01.json).

## 1 December 2026 · Brisbane ward-boundary consultation

Scoped 1 December 2026 Brisbane ward-boundary review: ECQ's dedicated review page and 30 November reminder invite public suggestions from 16 November at 9am until 7 December 2026 at 5pm. Neither opened body prints a timezone, so these are literal dates and times without an exact countdown. A proposed report and proposed wards for further consultation are expected in early 2027; finalisation is expected in late 2027. These are consultation stages, not determined or effective boundaries. Current mapped geometry, ward identities, election history, officeholder evidence and existing election dates retain their earlier sources. See the official review page for submission methods and publication guidelines.

[Official review](https://www.ecq.qld.gov.au/electoral-boundaries/local-government-boundary-reviews/divisional-boundary-reviews/brisbane-city-council-ward-boundary-review) · [Scoped review](../docs/releases/2026-12-01-brisbane-boundary-consultation.md) · [Prior record](places/history/brisbane-boundary-before-2026-12-01.json).

## 1 December 2026 - Walcha voting timetable

NSWEC now lists Walcha early voting from 11 January 2027 at 8:30 am and a separate Nowendoc mobile session on 9 January, 10 am to 2 pm. Literal new times retain null timezone; the date-only polling clock, other 28 timetable rows and earlier source dates remain unchanged. [Scoped review](../docs/releases/2026-12-01-walcha-voting-timetable.md).

## 2 December 2026 · Baird candidate information session

Scoped 2 December 2026 information-session review: the VEC publishes an online candidate information session at 6 pm on Tuesday 8 December 2026 and now provides a Microsoft Teams registration link, listed under Sources. The source prints no session timezone, so no session countdown is introduced. This is an information session, separate from nomination, accepted candidacy and polling. Existing election milestones and their earlier evidence remain unchanged.

[VEC official page](https://www.vec.vic.gov.au/voting/current-elections/knox-city-council-baird-ward-by-election) · [Scoped review](../docs/releases/2026-12-02-baird-information-session.md) · [Prior records](places/history/baird-information-session-before-2026-12-02.json).

## 2 December 2026 - City of Coffs Harbour Council by-election early-voting venues

Early-voting venues checked 2 December 2026: NSWEC's 2 December reminder lists Coffs Harbour Indoor Sports Stadium: 74A Bray Street, Coffs Harbour NSW 2450; Coffs Harbour Showground - Exhibition Halls: 123 Pacific Highway, Coffs Harbour NSW 2450; Toormina Community Centre: 171 Toormina Road, Toormina NSW 2452; Woolgoolga Uniting Church: 5 Trafalgar Street, Woolgoolga NSW 2456. Early voting is listed for Saturday 5 December and Monday 7 to Friday 11 December 2026. The reminder prints no session hours or timezone; venue hours and timezone are not printed by this reminder. The existing 12 December polling clock and separately sourced timetable remain unchanged. Event/candidate checks, status, representatives, historical contests and broader NSW research dates are unchanged. [Scoped review](../docs/releases/2026-12-02-coffs-early-voting-venues.md).

## 2 December 2026 - Hunter's Hill Council South Ward by-election early-voting venue

Early-voting venues checked 2 December 2026: NSWEC's 2 December reminder lists Hunter's Hill Town Hall: 22 Alexandra Street, Hunters Hill NSW 2110. Early voting is listed for Saturday 5 December and Monday 7 to Friday 11 December 2026. The reminder prints no session hours or timezone; venue hours and timezone are not printed by this reminder. The existing 12 December polling clock and separately sourced timetable remain unchanged. Event/candidate checks, status, representatives, historical contests and broader NSW research dates are unchanged. [Scoped review](../docs/releases/2026-12-02-hunters-hill-early-voting-venue.md).

## 5 December 2026 - Sarah Courtney current Senate service

The official Parliamentary Handbook API now positively records Sarah Courtney as a current Senator for Tasmania, Liberal Party of Australia, with service from 26 November 2026. This replaces the unresolved-status card. The formal selection resolution and oath remain separate source gaps. The other eleven representative records retain their earlier checks; this is not a complete current-roster reconciliation. Historical Duniam resignation evidence, 2025 contests, future election timing and geometry are preserved.

[Official source](https://handbookapi.aph.gov.au/api/individuals?$filter=PHID%20eq%20%27325235%27) · [Scoped review](../docs/releases/2026-12-05-courtney-current-service.md) · [Prior records](places/history/courtney-current-service-before-2026-12-05.json).

## 5 December 2026 - Milngin provisional first-preference count

NTEC's published first-preference snapshot, updated 4 December 2026 at 9:16 am with no printed timezone, records Andrew Victor MCTAGGART 48 and John BONSON 47, with 95 formal votes, 1 informal, 96 counted and enrolment 358. It is a provisional count, with no declared winner or current-office change. Candidate observation dates and existing election, postal-receipt and scheduled declaration instants retain their earlier evidence. Official HTML and linked PDF text copies were readable and crawled today; native requests returned 403 and PDF visual confirmation was unavailable.

[Official source](https://ntec.nt.gov.au/elections/current-elections/vdrc-milngin-ward-sup-by-election/results) · [Scoped review](../docs/releases/2026-12-05-milngin-primary-count.md) · [Prior records](places/history/milngin-primary-count-before-2026-12-05.json).

## 5 December 2026 - Carnarvon declared extraordinary election results

WAEC final declarations dated 3 December 2026 elect Burke Maslen as Shire President; Kay Mongoo, Dudley Maslen, Scott Medhurst and Kylie Coniglio for Town Ward; and David Gooch for Gascoyne/Minilya Ward. The 4 December Commission announcement corroborates the declared event. Earlier Coral Bay and Plantation unopposed events remain separate. No current-office, oath or first-meeting transition is inferred.

[Official declaration](https://www.elections.wa.gov.au/sites/default/files/content/3%20December%202026%20Extraordinary%20Elections/Results%20Notice/3%20December%202026%20Extraordinary%20Elections%20-%20Results%20of%20Election%20-%20Shire%20of%20Carnarvon.pdf) · [Scoped review](../docs/releases/2026-12-05-carnarvon-results.md) · [Prior records](places/history/carnarvon-results-before-2026-12-05.json).

## 5 December 2026 - Coolgardie declared extraordinary election result

WAEC declares Wade Tyler Leeson elected for the 3 December 2026 Coolgardie extraordinary councillor election. The signed declaration has a conflicting Plantation Ward heading; official event metadata and calculation evidence identify the Coolgardie councillor contest. The existing district label is preserved. No current-office or oath transition is inferred.

[Official declaration](https://www.elections.wa.gov.au/sites/default/files/content/3%20December%202026%20Extraordinary%20Elections/Results%20Notice/3%20December%202026%20Extraordinary%20Elections%20-%20Results%20of%20Election%20-%20Shire%20of%20Coolgardie.pdf) · [Scoped review](../docs/releases/2026-12-05-coolgardie-results.md) · [Prior records](places/history/coolgardie-results-before-2026-12-05.json).

## 5 December 2026 - Esperance declared extraordinary election result

WAEC final declaration dated 3 December 2026 elects Michael Ian Hart for the single Esperance Town Ward vacancy until 16 October 2027. The 4 December Commission announcement corroborates the declared event. Candidate nomination provenance, previous elections, existing office records and all timing remain separate and unchanged.

[Official declaration](https://www.elections.wa.gov.au/sites/default/files/content/3%20December%202026%20Extraordinary%20Elections/Results%20Notice/3%20December%202026%20Extraordinary%20Elections%20-%20Results%20of%20Election%20-%20Shire%20of%20Esperance.pdf) · [Scoped review](../docs/releases/2026-12-05-esperance-results.md) · [Prior records](places/history/esperance-results-before-2026-12-05.json).

## 5 December 2026 - final daily election publication receipts

Five prior source revisions completed exact-head Pages, Civic and Storage checks and byte verification of every changed file. Courtney current service, Milngin provisional counts and three WA declared-result units remain scoped. Source/current-office/oath gaps and prior observations are retained. This metadata adds no source review or browser acceptance.

[Final report](../docs/releases/2026-12-05-daily-election-review.md) · [Normalized audit](places/sources/election-review-2026-12-05.json) · [Publication ledger](history/site-publications.json).

## 6 December 2026 - Esperance current website roster

The fresh Shire of Esperance Elected Members directory and all nine linked profiles list Ron Chambers as Shire President, Wes Graham as Deputy Shire President, and Michael Hart in Town Ward. Six listed members have explicit Town labels and two Rural labels; the President has no printed ward label. Three prior council/ward snapshots are archived. This verifies the current-designated website listing, without establishing a source as-at date, oath, individual commencement or leadership-change effective date. All election, candidate, declared-result and timing records retain their earlier evidence.

[Official Elected Members directory](https://www.esperance.wa.gov.au/profiles/elected-members) · [Scoped review](../docs/releases/2026-12-06-esperance-current-roster.md) · [Prior snapshots](places/history/esperance-current-roster-before-2026-12-06.json).

## 6 December 2026 - final daily election publication receipts

One prior Esperance current-roster source revision completed exact-head Pages, Civic and Storage checks and byte verification of every changed file. Nine commission scopes retain their bounded source gaps. Earlier observations and the 5 December source records remain intact. This metadata adds no new source review or browser acceptance.

[Final report](../docs/releases/2026-12-06-daily-election-review.md) · [Normalized audit](places/sources/election-review-2026-12-06.json) · [Publication ledger](history/site-publications.json).

## 7 December 2026 - Kempsey Shire Council nomination lodgement details

Kempsey Shire Council nominations are now open and close at noon on 16 December 2026. New official instructions identify the council venue, physical office window and $125 deposit paid in person before close. The listed Returning Officer office is not open and accepts no nominations. General nomination-opening time and all existing election instants remain unchanged; source timezone is not printed.

[Official source](https://elections.nsw.gov.au/bulletins/2027-kempsey-shire-council-by-election-election-notice-2) · [Scoped review](../docs/releases/2026-12-07-kempsey-nomination-lodgement.md) · [Prior records](places/history/kempsey-nomination-lodgement-before-2026-12-07.json).

## 7 December 2026 - Moree Plains councillor vacancy

Moree Plains Shire Council’s 25 November 2026 notice confirms Peter Mailler resigned effective immediately. Only his serving-roster entry is removed and retained as a former representative with the dated notice basis. Council says a by-election will be held within three months; the poll date and timetable remain unconfirmed. The other eight source checks, two existing election events and 2024 contestants are preserved. The NSW summary appends the same sourced vacancy and unknown-date process.

[Official source](https://www.mpsc.nsw.gov.au/media-releases/2373-resignation-of-councillor-peter-mailler) · [Scoped review](../docs/releases/2026-12-07-moree-vacancy.md) · [Prior records](places/history/moree-vacancy-before-2026-12-07.json).

## 7 December 2026 - Walcha Council nomination lodgement details

Walcha Council nominations are now open and close at noon on 16 December 2026. New official instructions identify the council venue, physical office window and $125 deposit paid in person before close. The listed Returning Officer office is not open and accepts no nominations. General nomination-opening time and all existing election instants remain unchanged; source timezone is not printed.

[Official source](https://elections.nsw.gov.au/bulletins/2027-walcha-council-by-election-election-notice-2) · [Scoped review](../docs/releases/2026-12-07-walcha-nomination-lodgement.md) · [Prior records](places/history/walcha-nomination-lodgement-before-2026-12-07.json).

## 7 December 2026 - Tenterfield Shire Council nomination lodgement details

Tenterfield Shire Council nominations are now open and close at noon on 16 December 2026. New official instructions identify the council venue, physical office window and $125 deposit paid in person before close. The listed Returning Officer office is not open and accepts no nominations. General nomination-opening time and all existing election instants remain unchanged; source timezone is not printed. Notice 2 lists 9 am to 4:30 pm, while the event page gives 9:30 am for first-day council acceptance; both values remain source-labelled and the single reconciled opening time stays null.

[Official source](https://elections.nsw.gov.au/bulletins/tenterfield-shire-council-by-election-election-notice-2) · [Scoped review](../docs/releases/2026-12-07-tenterfield-nomination-lodgement.md) · [Prior records](places/history/tenterfield-nomination-lodgement-before-2026-12-07.json).

## 7 December 2026 - SA 2027 council candidate-information sessions

Alexandrina Council advertises a candidate information session on 9 December 2026 at Community Chambers, Wal Yuntu Warrin, 11 Cadell Street, Goolwa: registration 17:30 for an 18:00 start, with the event header ending 19:30. [Alexandrina invitation](https://www.alexandrina.sa.gov.au/discover/events/events/2026/candidate-information-session) gives email registration instructions. Tea Tree Gully advertises two same-content free briefings on 16 December 2026 and 20 January 2027, both 18:00-19:00 in the Banksia Room, Civic Centre, 571 Montague Road, Modbury. Its official page gives an Eventbrite registration link. Sources print no session timezone; no session instant or countdown is added. Native requests returned 403 and official retrieved-copy ages are retained. A conflicting lower 20 January 2026 line on the linked Tea Tree Gully election page is disclosed; the dedicated invitation and upper list consistently advertise 20 January 2027. Original poll/nomination/ballot timing, candidates, representation and unrelated observation dates remain exact. Registration targets, form/privacy details and continued booking acceptance were not tested.

[Official source](https://www.teatreegully.sa.gov.au/community-and-recreation/events/eventbrite/candidate-briefing) · [Scoped review](../docs/releases/2026-12-07-sa-2027-candidate-information-sessions.md) · [Prior records](places/history/sa-2027-candidate-information-sessions-before-2026-12-07.json).

## 7 December 2026 - final daily election publication receipts

Five prior source revisions for Kempsey, Moree Plains, Walcha, Tenterfield and two SA councils completed exact-head Pages, Civic and Storage checks and byte verification of every changed file. Nine commission scopes and a targeted Moree vacancy supplement retain their bounded source gaps. Earlier observations and existing source records remain intact. The actual post-live cloud browser outcome is recorded in the report and normalized audit. This metadata adds no new source review and makes no receipt claim for its own later revision.

[Final report](../docs/releases/2026-12-07-daily-election-review.md) · [Normalized audit](places/sources/election-review-2026-12-07.json) · [Publication ledger](history/site-publications.json).


## 7 December 2026 — Victoria results presentation

Event `vic-2026-general`, Assembly and Council on retained 2022 boundaries. Replaced the homepage pre-poll card with a dated ABC projection, linked VEC count status and verified the 30 November Premier appointment against Gazette S 728 and Parliament. Canonical snapshot: `content/elections/vic-2026-results.json`. Pre-election members, candidates, composition and all geometry retained with explicit archive labels. New member roster and final Council seat totals remain unverified. See `docs/releases/2026-12-07-victoria-results.md` for checks and delivery. Next trigger: updated count, official declarations or published new roster.

## 2026-12-08 — Victoria results monitoring: no seat or declaration change

Scope: `vic-2026-general`, polling day 28 November 2026; all 88 Assembly districts and eight Council regions (40 seats). Fetched origin/main and confirmed the clean monitoring checkout at `4b1a5ac8d795c50049b758f057849fb79d60631a` before this check.

Checked the [VEC district results](https://www.vec.vic.gov.au/results/2026-results/district-election-page), updated 8 December 2026 09:45:16, and [VEC region results](https://www.vec.vic.gov.au/results/2026-results/region-election-page), updated 8 December 2026 09:30:16. Neither page prints its timezone. Districts remain 88/88 counting and 0/88 declared/final; regions remain 8/8 counting and 0/8 declared/final. Lower-house rechecks continue; the regional summary still contains primary figures only. The official completion condition is not met.

[ABC projections](https://www.abc.net.au/news/elections/vic/2026/results), updated 8 December 2026 at 9:32 am, remain Coalition 69, Greens 8, Labor 3, One Nation 1, Others 0, with seven seats in doubt. ABC's counted percentage has advanced from 89.5% to 89.6%; this routine vote-progress change does not establish a new seat outcome or declaration. These projections remain separate from the VEC's official count.

Delivery: no seat/outcome, declaration or finality change to publish. Retained the explicitly dated 7 December canonical snapshot and rendered pages; did not advance source dates, infer elected members, or regenerate historical candidate/representation records. This local-only audit entry is the sole file change; no commit, push or deployment. Source comparison and scoped diff review only; build, publication-contract and browser checks were not rerun because no published inputs or pages changed. The daily Victoria automation remains active; next trigger is a changed seat projection, official declaration, recount status or final result. Final completion notification remains pending all 88 districts and all eight regions being officially settled.


## 2026-12-12 — Victoria: eight declarations and four projected seats in doubt

Scope: vic-2026-general, 28 November 2026; 88 Assembly districts and eight Council regions. Synced with main 04a69d41462adddf1f32014c23c637a67f7425b2, preserving the prior local audit entry and the funding integration. Trigger: new VEC declarations and changed ABC projected seats. Boundaries, historical candidates, original source dates and parliamentary roster archives are unchanged.

Canonical input: content/elections/vic-2026-results.json. Dependants: home, Victoria portal and election results; eight district declaration notices through tools/vic_results.py and tools/build-vic-results.py. The national generator uses the same notice renderer. The atlas, state summary and remaining electorate pages already link the results and identify historical rosters; no unsupported new roster is inferred.

Evidence checked 12 December: VEC district and region summaries both updated 15:00:18 (timezone not printed), plus the declaration schedule and each of eight elected-member district pages. ABC updated 3:02 pm: Coalition 71, Greens 8, Labor 3, One Nation 2, Others 0, four in doubt, 91.2% counted. VEC: eight districts declared/final; zero of eight regions declared/final. The VEC district summary also continues to display 88/88 counting; this overlapping status is not treated as 96 districts. Scheduled future declarations are not completed results. Source URLs and declaration dates are retained in the canonical record; the superseded snapshot is archived in content/history/vic-2026-results-before-2026-12-12.json.

Delivery and checks: results, data, dates, links, discovery, maintenance, reference/funding checks and full national structural/publication contracts passed. Corrected an initial footer-date mismatch, then reran the affected checks and structural audit. Repeated results/election builds are byte-idempotent. Source and history preservation verified. Prepared for the authorized normal push; exact-commit deployment and served-file receipts follow in this chat. Cloud browser review remains unavailable and is not claimed. Completion condition is not met. Daily monitoring continues.

## 12 December 2026 - Redland mailed ballot packs and advertised postal-assistance offices

Scoped 12 December 2026 Redland postal-assistance review: ECQ reports ballot packs have been mailed. For replacement-pack help or completed postal-ballot drop-off, it advertises the Returning Officer's office at 233 Middle Street, Cleveland: weekdays 9am to 5pm and Saturday 12 December 8am to 6pm. Island pop-up sessions were advertised for 11 and 12 December, 10am to 4pm, at Coochiemudlo Island Community Hall, Karragarra Island Rural Fire Brigade Training Room, Lamb Island Pioneer Hall, Macleay Island Community Hall, Dunwich Community Hall and Russell Island Recreation Hall. These are advertised assistance hours, not verified live-open status. The source prints no timezone for office sessions. The full-postal election method, previously verified completion and receipt deadlines, candidate records and their original check dates are retained.

[Official source](https://www.ecq.qld.gov.au/elections/election-events/redland-city-council-mayoral-by-election) · [Scoped review](../docs/releases/2026-12-12-redland-postal-assistance.md) · [Prior records](places/history/redland-postal-assistance-before-2026-12-12.json).

## 12 December 2026 - Baird Ward postal redirection and accessible-ballot deadlines

The VEC Baird Ward page gives two imminent postal-assistance deadlines: ballot-pack redirection applications close at 5 pm on Monday 14 December 2026, and large-print or braille ballot-pack registrations close at 5 pm on Tuesday 15 December 2026. Redirection is offered for electors who will be away when packs are mailed or whose mailing address has changed since the roll closed. Large-print or braille packs are for electors who are blind or have low vision; an existing registration does not need to be repeated. The page prints no timezone for these two cutoffs, so their hours remain literal and receive no new countdown. Existing election and nomination instants, candidates and earlier session observations retain their sources.

[Official source](https://www.vec.vic.gov.au/voting/current-elections/knox-city-council-baird-ward-by-election) · [Scoped review](../docs/releases/2026-12-12-baird-voter-assistance-deadlines.md) · [Prior records](places/history/baird-voter-assistance-deadlines-before-2026-12-12.json).

## 12 December 2026 - Carnarvon current council and ward roster

Fresh native official Carnarvon sources now list a Shire President and seven councillors and describe elected governance as restored. Burke Maslen is listed as President, with seven councillors explicitly assigned to the four wards. The prior Commissioner snapshot remains archived with its original evidence. Exact oath, first-meeting, individual commencement and Commissioner cessation dates are not established by these directory listings. Declared election results, historical ballots, geometry and all existing election clocks remain unchanged.

[Official source](https://www.carnarvon.wa.gov.au/profiles/councillors) · [Scoped review](../docs/releases/2026-12-12-carnarvon-current-roster.md) · [Prior records](places/history/carnarvon-current-roster-before-2026-12-12.json).

## 12 December 2026 - Coolgardie officially welcomes Councillor Wade Leeson

The fresh native Coolgardie election page positively welcomes Wade Leeson as its newest Council member. His named current-member listing is added separately from the already recorded declared election result. The six earlier representatives retain their original 17 October checks; the separate current directory still shows those six and does not yet include Leeson. Complete current statutory membership, individual profile, oath and commencement dates remain unverified.

[Official source](https://www.coolgardie.wa.gov.au/council/our-council/2026-lg-extraordinary-elections.aspx) · [Scoped review](../docs/releases/2026-12-12-coolgardie-current-member.md) · [Prior records](places/history/coolgardie-current-member-before-2026-12-12.json).

## 12 December 2026 - Brisbane ward-boundary suggestions closed; submissions under consideration

Scoped 12 December 2026 Brisbane ward-boundary stage review: ECQ says suggestions were accepted from 16 November at 9am until 7 December at 5pm and the LGCC is considering submissions. Submissions will be published soon; a proposed report, proposed wards and further consultation are expected in early 2027. This explicitly establishes the ended suggestions round. The source prints no timezone for the existing literal opening/closing values and supplies no exact future proposal or determination date. Current mapped boundaries and ward identities retain their existing edition.

[Official source](https://www.ecq.qld.gov.au/electoral-boundaries/local-government-boundary-reviews/divisional-boundary-reviews/brisbane-city-council-ward-boundary-review) · [Scoped review](../docs/releases/2026-12-12-brisbane-boundary-suggestions-closed.md) · [Prior records](places/history/brisbane-boundary-suggestions-closed-before-2026-12-12.json).

## 12 December 2026 - Derwent Valley current-directory member listing

The official current-designated Derwent Valley directory copy retrieved on 12 December lists seven named members, including Councillor Melinda Pearce, Mayor Casey Farrell and Deputy Mayor Luke Browning. The reader reports that it was crawled four days ago; native origin access returned HTTP403. This supplies a positive website listing beyond the earlier result-only placeholder, while exact oath, commencement and complete statutory membership remain unverified. All earlier recount and election records remain unchanged.

[Official source](https://www.derwentvalley.tas.gov.au/council/elected-members/councillor-contacts) · [Scoped review](../docs/releases/2026-12-12-derwent-valley-current-roster.md) · [Prior records](places/history/derwent-valley-current-roster-before-2026-12-12.json).

## 12 December 2026 - Esperance exact historical resignation date

The official 8 September 2026 Special Council minutes, page 8, establish that the Esperance Town Ward vacancy occurred on 25 August 2026. The council website independently dates Gemma Johnston's resignation to that day. A separate vacancy review records the exact historical date while preserving the earlier month-only notice observation. The completed extraordinary election, declared result, current nine-member roster, candidates, voting deadlines and clock fields remain unchanged.

[Official source](https://infocouncil.esperance.wa.gov.au/Infocouncil/Open/2026/09/SPC_08092026_MIN_AT.PDF) · [Scoped review](../docs/releases/2026-12-12-esperance-resignation-date.md) · [Prior records](places/history/esperance-resignation-date-before-2026-12-12.json).

## 12 December 2026 - final daily election publication receipts

Seven prior content revisions completed exact-head Pages, Civic and Storage checks plus raw-byte verification of every changed file. The nine bounded commission scopes retain source-access and current-office gaps. The actual post-live cloud-browser outcome is recorded separately. This metadata adds no new broad source review and excludes its own future deployment receipt.

[Final report](../docs/releases/2026-12-12-daily-election-review.md) · [Normalized audit](places/sources/election-review-2026-12-12.json) · [Publication ledger](history/site-publications.json).


## 2026-12-13 — Victoria: one projected Assembly seat remains in doubt

Scope: vic-2026-general, 28 November 2026, 88 Assembly districts and eight Council regions. Clean checkout fast-forwarded to f6a62315d3c59da45772dd3909718ea1fbd6e54e, preserving the separate national election updates. ABC's 13 December 9:03 am tally projects Coalition 73, Greens 9, Labor 3, One Nation 2 and Others 0, with Melton the one seat in doubt; 91.2% counted. These are projections, not VEC declarations.

VEC district and region summaries updated 13 December 09:00:18 (timezone not printed): eight districts declared/final, zero Council regions declared/final, all eight regions counting. The completed declaration schedule remains the same eight districts; future scheduled declarations are not outcomes. No new recount/declaration status is asserted beyond the checked summaries and schedule. Official completion is not met.

Canonical source: content/elections/vic-2026-results.json; prior bytes archived in content/history/vic-2026-results-before-2026-12-13.json. Dependants: home, election page and Victoria portal via tools/vic_results.py and existing builders. Individual elected-member source checks keep 12 December separately from the summary check; historical members, candidates, boundaries, atlas and state-summary archive labels retain their dates. The shared district-notice renderer now uses each declaration's own source-check date, so refreshing aggregate totals does not falsely refresh individual records. The remaining electorate pages link the updated central tally.

Sources: https://www.abc.net.au/news/elections/vic/2026/results ; https://www.vec.vic.gov.au/results/2026-results/district-election-page ; https://www.vec.vic.gov.au/results/2026-results/region-election-page ; https://www.vec.vic.gov.au/voting/2026-state-election/declaration-schedule . Results, dates, links, Victoria data, navigation, discovery, maintenance, full national structural validation and all 2,081 publication contracts passed. Repeat builds are byte-idempotent; unrelated inputs and all individual electorate pages remain unchanged. Prepared for the authorized normal push with deployment/live-file receipts in this chat. Cloud browser review remains outstanding. Daily monitoring continues.

## 13 December 2026 · Council by-election counts

Redland mayoral by-election, Coffs Harbour and Hunters Hill South Ward moved from voting to preliminary counts. Candidate records, officeholders and earlier contests retain their own evidence dates. [Review and sources](../docs/releases/2026-12-13-redland-counting.md).

## 13 December 2026 - Coffs Harbour progressive first-preference snapshot

Scoped 13 December 2026 Coffs Harbour first-preference snapshot: the official report prints an update of 12 December 2026 at 9:44:26 PM, with no timezone label. It records 37246 formal votes, 2519 informal and 39765 total ballot papers. The displayed venue status Final for Saturday means an election-night reporting pause, not a final result or elected candidate. The official counting guide says no counting on Sunday; further counting from 14 December, preference distribution on 30 December and declaration on 31 December are published plans subject to change. The existing voting-closed/preliminary-count status, original candidate identities and nomination checks, postal-receipt deadline and current representation are retained.

[Official source](https://results.elections.nsw.gov.au/LB2615/Coffs_Harbour/Councillor/FirstPreferencesReport.html) · [Scoped review](../docs/releases/2026-12-13-coffs-harbour-first-preference-snapshot.md) · [Prior records](places/history/coffs-harbour-first-preference-snapshot-before-2026-12-13.json).

## 13 December 2026 - Hunters Hill South Ward progressive first-preference snapshot

Scoped 13 December 2026 Hunters Hill South Ward first-preference snapshot: the official report prints an update of 12 December 2026 at 9:44:26 PM, with no timezone label. It records 3422 formal votes, 56 informal and 3478 total ballot papers. The displayed venue status Final for Saturday means an election-night reporting pause, not a final result or elected candidate. The official counting guide says no counting on Sunday; further counting from 14 December, preference distribution on 30 December and declaration on 31 December are published plans subject to change. The existing voting-closed/preliminary-count status, original candidate identities and nomination checks, postal-receipt deadline and current representation are retained.

[Official source](https://results.elections.nsw.gov.au/LB2615/Hunters_Hill/Hunters_Hill_South/Councillor/FirstPreferencesReport.html) · [Scoped review](../docs/releases/2026-12-13-hunters-hill-first-preference-snapshot.md) · [Prior records](places/history/hunters-hill-first-preference-snapshot-before-2026-12-13.json).

## 13 December 2026 - final daily election publication receipts

Two prior content revisions completed exact-head Pages, Civic and Storage checks plus raw-byte verification of every changed file. The nine bounded commission scopes retain source-access and current-office gaps. The actual post-live cloud-browser outcome is recorded separately. This metadata adds no new broad source review and excludes its own future deployment receipt.

[Final report](../docs/releases/2026-12-13-daily-election-review.md) · [Normalized audit](places/sources/election-review-2026-12-13.json) · [Publication ledger](history/site-publications.json).

## Victoria results, 14 December 2026

[ABC](https://www.abc.net.au/news/elections/vic/2026/results) at 1:33 pm AEDT projects Coalition 74, Greens 9, Labor 3, One Nation 2 and Others 0. The tally is 91.2% counted with no projected seats in doubt.

The [VEC completed schedule](https://www.vec.vic.gov.au/voting/2026-state-election/declaration-schedule) adds Oakleigh, Ringwood, South-West Coast and St Albans to the previous eight. The [district results](https://www.vec.vic.gov.au/results/2026-results/district-election-page) and [region results](https://www.vec.vic.gov.au/results/2026-results/region-election-page) still show the 13 December 21:00:19 snapshot with eight and zero declared respectively. The four district pages do not yet identify elected members. All eight regions are counting. No official final result or recount outcome inferred.

The previous snapshot is archived in content/history/vic-2026-results-before-2026-12-14.json. The home, Victoria, election and four district pages reflect the change. Other historical records, maps and original source dates are preserved. Browser review outstanding.

## 14 December 2026 - Nine further Victorian district declarations and four elected names

VEC now confirms 21 of 88 districts declared, up from 12 in the incoming 14 December snapshot. Individual result pages verify the nine new elected names and supply four names that were previously null. All thirteen completed declarations are dated 14 December in the official schedule. Council regions remain 0 of 8 declared. ABC projections and pre-election officeholder archives stay separate.

[Official VEC summary](https://www.vec.vic.gov.au/results/2026-results/district-election-page) · [Scoped report](../docs/releases/2026-12-14-vic-declarations.md) · [Prior complete snapshot](history/vic-results-before-21-declarations-2026-12-14.json).

## 14 December 2026 - Baird nominations open and ballot redirection closed

Scoped 14 December 2026 Baird Ward review: the VEC explicitly states nominations are open until noon 22 December and ballot-pack redirection applications have closed. This is a positive source confirmation, not a clock-only closure. Large-print or braille registrations retain the previously recorded 15 December 5 pm cutoff with no printed timezone. Original nomination instants, source checks, candidates, election timing and earlier information-session observations remain.

[Official source](https://www.vec.vic.gov.au/voting/current-elections/knox-city-council-baird-ward-by-election) · [Scoped review](../docs/releases/2026-12-14-baird-status-20261214.md) · [Prior records](places/history/baird-status-20261214-before-2026-12-14.json).

## 14 December 2026 - Coffs Harbour updated progressive first preferences

Scoped 14 December 2026 Coffs Harbour first-preference snapshot: the official report prints an update of 14/12/2026 5:12:42 PM, with no timezone label. It records 43074 formal votes, 2884 informal and 45958 total ballot papers. Its displayed venue status is Continuing, meaning initial or check-count figures can change. These remain progressive first preferences, with no elected result declared. The existing provisional counting guide, voting-closed/preliminary-count status, original candidate identities and nomination checks, postal-receipt deadline and current representation are retained.

[Official source](https://results.elections.nsw.gov.au/LB2615/Coffs_Harbour/Councillor/FirstPreferencesReport.html) · [Scoped review](../docs/releases/2026-12-14-coffs-harbour-first-preferences-20261214.md) · [Prior records](places/history/coffs-harbour-first-preferences-20261214-before-2026-12-14.json).

## 14 December 2026 - Hunters Hill South Ward updated progressive first preferences

Scoped 14 December 2026 Hunters Hill South Ward first-preference snapshot: the official report prints an update of 14/12/2026 3:36:24 PM, with no timezone label. It records 3443 formal votes, 53 informal and 3496 total ballot papers. Its displayed venue status is Continuing, meaning initial or check-count figures can change. These remain progressive first preferences, with no elected result declared. The existing provisional counting guide, voting-closed/preliminary-count status, original candidate identities and nomination checks, postal-receipt deadline and current representation are retained.

[Official source](https://results.elections.nsw.gov.au/LB2615/Hunters_Hill/Hunters_Hill_South/Councillor/FirstPreferencesReport.html) · [Scoped review](../docs/releases/2026-12-14-hunters-hill-first-preferences-20261214.md) · [Prior records](places/history/hunters-hill-first-preferences-20261214-before-2026-12-14.json).

## 14 December 2026 - final daily election publication receipts

Four prior content revisions completed exact-head Pages, Civic and Storage checks plus raw-byte verification of every changed file. The nine bounded commission scopes retain source-access and current-office gaps. The actual post-live cloud-browser outcome is recorded separately. This metadata adds no new broad source review and excludes its own future deployment receipt.

[Final report](../docs/releases/2026-12-14-daily-election-review.md) · [Normalized audit](places/sources/election-review-2026-12-14.json) · [Publication ledger](history/site-publications.json).

## Victoria count update, 15 December 2026

The [completed VEC schedule](https://www.vec.vic.gov.au/voting/2026-state-election/declaration-schedule) adds 33 districts to the 21 previously recorded. There are 54 completed declarations and 34 outstanding. The [district summary](https://www.vec.vic.gov.au/results/2026-results/district-election-page) and [region summary](https://www.vec.vic.gov.au/results/2026-results/region-election-page) still show 14 December at 22:11:09 with 21 named Assembly members and zero declared regions. The 33 district results were checked individually. No names were inferred. [ABC reported the Melton recount request was declined](https://www.abc.net.au/news/2026-12-14/one-nation-matthew-katselis-refused-recount-vic-election-melton/107498982).

[ABC projections](https://www.abc.net.au/news/elections/vic/2026/results) at 10:35 am AEDT remain Coalition 74, Greens 9, Labor 3, One Nation 2 and Others 0. All 88 seats are projected with 91.2% counted. Official counting continues.

The snapshot before this change is in content/history/vic-2026-results-before-2026-12-15.json. Only the home, Victoria, election and 33 affected district result panels changed. Earlier officeholders, candidate history, map boundaries and source dates are preserved. Cloud browser verification is outstanding.

## 15 December 2026 - Victoria completed declarations rise to 79

VEC completed declarations now total 79 of 88 districts, up from 54 in the incoming snapshot. The 25 additional completed declarations are dated 15 December in the official schedule. The delayed results summary remains 21 of 88 at 14 December 22:11:09; no elected-member names could be verified from the 58 pending-name district pages. Known names and unknowns, ABC projections, the Melton recount observation, current-office archives and upper-house results remain separate and unchanged.

[Official VEC summary](https://www.vec.vic.gov.au/voting/2026-state-election/declaration-schedule) · [Scoped report](../docs/releases/2026-12-15-vic-declarations.md) · [Prior complete snapshot](history/vic-results-before-79-declarations-2026-12-15.json).

## 15 December 2026 - Tenterfield A Ward nominated candidate published

Scoped 15 December 2026 Tenterfield A Ward nomination review: the official event page lists PETERSON Andrew as an Independent nominated candidate, displayed in receipt order. The page prints an update of 14 December 2026 at 9:00 AM, with no timezone; this does not establish the nomination receipt date or time. Nominations remain open until noon on 16 December. No final ballot order, uncontested outcome or current-office transition is inferred. Existing timetable, lodgement observations, historical contests and original checks are retained.

[Official source](https://elections.nsw.gov.au/elections/local-government-elections/tenterfield-shire-council-a-ward-by-election) · [Scoped review](../docs/releases/2026-12-15-tenterfield-nominee-20261215.md) · [Prior records](places/history/tenterfield-nominee-20261215-before-2026-12-15.json).

## 15 December 2026 - Redland dated aggregate-count snapshot

Scoped 15 December 2026 review: ECQ’s statement dated 14 December reports 68,483 votes counted, about 53.82% of voters, as of “Sunday” (the preceding Sunday, 13 December, by calendar context). No clock time or timezone is printed for that snapshot. Counting continues and a declaration is expected most likely after the 22 December postal-return cutoff. No candidate tally, declaration or current-office transition was verified. The earlier approximate 69,000 ballots available on election night is retained separately; it is not the number counted. Candidate certification checks and existing timetable instants retain their original evidence. The same 14 December statement advertises hand-delivery of completed postal votes at 233 Middle St, Cleveland, on weekdays from 10 am to 2 pm. No timezone is printed for these hours and no live opening or ballot acceptance was tested.

[Review and sources](../docs/releases/2026-12-15-redland-aggregate-count-20261215.md).

## 15 December 2026 - Coffs Harbour updated progressive first preferences

Scoped 15 December 2026 Coffs Harbour first-preference snapshot: the official report prints an update of 15/12/2026 4:34:02 PM, with no timezone label. It records 43051 formal votes, 2869 informal and 45920 total ballot papers. Its displayed venue status is Continuing, so check-count figures can change, including decreasing. These remain progressive first preferences, with no elected result declared. The existing provisional counting guide, original candidate identities and nomination checks, voting-closed status, postal-receipt deadline and current representation are retained.

[Official source](https://results.elections.nsw.gov.au/LB2615/Coffs_Harbour/Councillor/FirstPreferencesReport.html) · [Scoped review](../docs/releases/2026-12-15-coffs-harbour-first-preferences-20261215.md) · [Prior records](places/history/coffs-harbour-first-preferences-20261215-before-2026-12-15.json).

## 15 December 2026 - Hunters Hill South Ward updated progressive first preferences

Scoped 15 December 2026 Hunters Hill South Ward first-preference snapshot: the official report prints an update of 15/12/2026 11:45:32 AM, with no timezone label. It records 3443 formal votes, 53 informal and 3496 total ballot papers. Its displayed venue status is Continuing, so check-count figures can change, including decreasing. These remain progressive first preferences, with no elected result declared. The existing provisional counting guide, original candidate identities and nomination checks, voting-closed status, postal-receipt deadline and current representation are retained.

[Official source](https://results.elections.nsw.gov.au/LB2615/Hunters_Hill/Hunters_Hill_South/Councillor/FirstPreferencesReport.html) · [Scoped review](../docs/releases/2026-12-15-hunters-hill-first-preferences-20261215.md) · [Prior records](places/history/hunters-hill-first-preferences-20261215-before-2026-12-15.json).

## 15 December 2026 — ECSA council candidate briefings

Checked the official ECSA briefing notice over ordinary HTTPS. Added advertised in-person sessions for 18 January 2027 at Cooinda Community Centre, Sturt, and 20 January 2027 at Elizabeth TAFE, Elizabeth, both 17:30–19:00. The notice prints no session timezone; no session instant or clock is introduced. This is a statewide prospective-candidate information update. Existing Tea Tree Gully and Alexandrina invitations, nomination/voting timetable, accepted-candidate state, broad source dates, history and geometry are retained. Source: https://ecsa.sa.gov.au/lg-news/lg-15122026; evidence: content/places/sources/sa-ecsa-candidate-briefings-2026-12-15.json. No registration, contact, nomination or attendance action was performed. Source/data preparation alone is not publication or browser acceptance.

## 15 December 2026 - final daily election publication receipts

Six prior source revisions completed 18 successful workflows at their exact commits and live byte verification for every changed file. Nine bounded commission scopes retain access, source-copy and current-office limits. The incoming baseline has its own separate three-workflow receipt. This metadata appends only six source receipts and excludes its own later deployment.

[Final report](../docs/releases/2026-12-15-daily-election-review.md) · [Normalized audit](places/sources/election-review-2026-12-15.json).

## Victoria count update, 16 December 2026

The [VEC completed schedule](https://www.vec.vic.gov.au/voting/2026-state-election/declaration-schedule) lists 86 districts. Croydon and Sydenham remain scheduled. [District results](https://www.vec.vic.gov.au/results/2026-results/district-election-page) updated 15 December at 20:18:07 identify 82 members, confirmed against individual records. Liberal 57, The Nationals 11, The Greens 9, Australian Labor Party 3 and One Nation Victoria 2. Four declarations on 16 December await names in the results pages. They are Sunbury, Kororoit, Yan Yean and Ripon. The [Council](https://www.vec.vic.gov.au/results/2026-results/region-election-page) has no declared regions. Official counting continues.

[ABC projections](https://www.abc.net.au/news/elections/vic/2026/results) at 9:28 am AEDT remain Coalition 74, Greens 9, Labor 3, One Nation 2 and Others 0 with 91.2% counted. The earlier Melton recount note is preserved.

The previous snapshot is in content/history/vic-2026-results-before-2026-12-16.json. The three main results panels and 65 district pages changed. Earlier confirmed names, officeholders, candidate history and boundaries retain their source dates. Cloud browser verification is outstanding.

## 16 December 2026 - Coffs Harbour updated progressive first preferences

Scoped 16 December 2026 Coffs Harbour first-preference snapshot: the native NSWEC report prints 16/12/2026 4:30:24 PM without a timezone. It records 43099 formal votes, 2872 informal and 45971 total ballot papers. The displayed venue count status remains Continuing. Figures remain progressive first preferences; no elected result or current-office transition is established. Earlier ballot identities, nomination checks, voting status, postal deadline and provisional counting program retain their dates.

[Scoped review](../docs/releases/2026-12-16-coffs-harbour-first-preferences-20261216.md).

## 16 December 2026 - Victoria declares all 88 Assembly districts

VEC now records all 88 Assembly districts as completed declarations and declared/final, up from 86 completed and 82 named in the incoming 16 December snapshot. Croydon and Sydenham declarations are dated 16 December. Native summary and six specific district pages identify the remaining members: Jack Chakoma (Kororoit), Megan Read (Ripon), Simmone Cottom (Sunbury), Amanda Dow (Yan Yean), Toby Wooldridge (Croydon) and Nathalie Moussi (Sydenham), each printed Liberal. The summary prints 16 December 2026 17:00:19 without a timezone. Upper-house regions remain 0 of 8 declared at the same printed update. Counting continues; no current-office or oath transition is inferred.

[Official VEC summary](https://www.vec.vic.gov.au/results/2026-results/district-election-page) · [Scoped report](../docs/releases/2026-12-16-vic-final-district-declarations.md) · [Prior complete snapshot](history/vic-results-before-final-districts-2026-12-16.json).

## 16 December 2026 - Redland result dataset publishes a later aggregate with no declaration

Scoped 16 December 2026 result-data review: ECQ's official Redland summary JSON, dataset lastUpdated 2026-12-16T19:49:19.886722+10:00, reports 74,974 votes counted from enrolment 127,235. The status JSON labels the count 58.93% counted. Separate published buckets report preliminary 73,845 formal and 1,129 informal, and primary 73,860 formal and 1,114 informal; both total 74,974 and are not added together. The summary has declarationCount 0 and no declarations, and the declared-candidates JSON is empty. No elected winner or current-office transition is established. The earlier 14 December statement's 68,483 counted as of Sunday 13 December, and about 69,000 ballots available on election night, remain separately dated history. November candidate-certification dates, postal-vote deadlines and assistance evidence remain unchanged.

[Review and sources](../docs/releases/2026-12-16-redland-results-aggregate.md).

## 16 December 2026 - Kempsey nominated candidates published

Scoped 16 December 2026 Kempsey nomination review: the native NSWEC event page lists 6 nominated candidates in receipt order. Its printed last update is 16 December 2026 at 3:18 PM, without a timezone; this does not establish individual nomination receipt dates or times. Final candidate lists will be published in ballot draw order after the 17 December 10 am draw, according to the fresh NSWEC notice. The advertised noon 16 December nomination deadline is retained; no separate closure, final ballot order, uncontested outcome or current-office transition is inferred. The notice misprints the electoral-material cutoff year as 2026, while the exact event timetable gives 8 January 2027; the existing 2027 deadline is retained. Other timetable facts and historical records keep their own checks.

[Scoped review](../docs/releases/2026-12-16-kempsey-nominees-20261216.md).

## 16 December 2026 - Walcha nominated candidates published

Scoped 16 December 2026 Walcha nomination review: the native NSWEC event page lists 3 nominated candidates in receipt order. Its printed last update is 16 December 2026 at 3:25 PM, without a timezone; this does not establish individual nomination receipt dates or times. Final candidate lists will be published in ballot draw order after the 17 December 10 am draw, according to the fresh NSWEC notice. The advertised noon 16 December nomination deadline is retained; no separate closure, final ballot order, uncontested outcome or current-office transition is inferred. The notice misprints the electoral-material cutoff year as 2026, while the exact event timetable gives 8 January 2027; the existing 2027 deadline is retained. Other timetable facts and historical records keep their own checks.

[Scoped review](../docs/releases/2026-12-16-walcha-nominees-20261216.md).

## 16 December 2026 - Milngin publishes a later provisional primary count

Scoped 16 December 2026 Milngin primary-count review: NTEC's Results page and linked voting-centre PDF text now report Andrew Victor MCTAGGART 50 first preferences (48.5%) and John BONSON 53 (51.5%), with 103 formal (98.1%), two informal (1.9%) and 105 counted (29.3%) from enrolment 358. The primary count is labelled updated 16 Dec 2026 12:18 pm; no timezone is printed. The earlier 4 December 9:16 am snapshot is retained in resultsHistory. These are provisional first preferences, not a declared result or current-office change. The timetable still advertises declaration on 17 December at 10 am; that remains a scheduled milestone. Native NTEC page/PDF requests returned403; the official reader copies were labelled crawled today, and PDF screenshot access failed. Candidate checks, all existing event/receipt instants and their earlier timezone provenance remain unchanged.

[Scoped review](../docs/releases/2026-12-16-milngin-primary-count-20261216.md).

## 2026-12-16 - Carnarvon directory names Mark Young Deputy President

Scoped 16 December 2026 native official directory and individual-profile review: Mark Young is now listed as Deputy President for Coral Bay Ward, term October 2029. The linked 15 December meeting page still supplies agendas only, so the selection date, oath, meeting outcome and precise commencement remain unverified. Other seven representative records retain their 12 December checks.

[Official source](https://www.carnarvon.wa.gov.au/profiles/councillors/mark-young) | [Scoped review](../docs/releases/2026-12-16-carnarvon-deputy-president-20261216.md) | [Prior records](places/history/carnarvon-deputy-president-before-2026-12-16.json).

## 2026-12-16 - Coolgardie directory now links Councillor Wade Leeson

Scoped 16 December 2026 native official directory and individual-profile review: the seven-name current directory now includes Councillor Wade Leeson, and his linked profile states term 2027. This resolves the earlier welcome-versus-directory gap. The six earlier representative records keep their original 17 October checks; exact oath, commencement and complete statutory membership remain unverified.

[Official source](https://www.coolgardie.wa.gov.au/profiles/elected-members/cr-wade-leeson) | [Scoped review](../docs/releases/2026-12-16-coolgardie-current-profile-20261216.md) | [Prior records](places/history/coolgardie-current-profile-before-2026-12-16.json).

## 2026-12-16 - Hobart directory names John Kelly Deputy Lord Mayor

Scoped 16 December 2026 official current-directory reader review: John Kelly is listed as Deputy Lord Mayor, corroborated by the linked individual profile. The directory copy was reported crawled today and the profile two weeks ago; native ordinary requests return HTTP403. His exact selection, oath and commencement dates remain unverified. Other eight representatives retain their 13 November checks and all historical election outcomes remain separate.

[Official source](https://www.hobartcity.com.au/Council/About-Council/Elected-Members/Current-Elected-Members) | [Scoped review](../docs/releases/2026-12-16-hobart-deputy-lord-mayor-20261216.md) | [Prior records](places/history/hobart-deputy-lord-mayor-before-2026-12-16.json).

## 2026-12-16 - Tasman directory supplies seven current-designated member listings

Scoped 16 December 2026 official current-directory reader review: the Tasman councillor page lists seven names, including Mayor Rod Macdonald, Deputy Mayor Steve McQueeney and Councillor Alan Hull. The copy was reported crawled last week; native ordinary HTTPS fails under normal TLS. The page retains stale general boilerplate saying the next election is in 2026. These are positive website listings, with oath, exact commencement and complete statutory membership unverified; historical results and the earlier roster remain separate.

[Official source](https://www.tasman.tas.gov.au/council/council/councillors/) | [Scoped review](../docs/releases/2026-12-16-tasman-current-directory-20261216.md) | [Prior records](places/history/tasman-current-directory-before-2026-12-16.json).

## 2026-12-16 - King Island directory positively lists David Bowden

Scoped 16 December 2026 native official current-directory review: David Bowden is positively listed with the six already recorded members, including the new November 2026 members. His directory text says member since December 2021, which is not used as a 2026 oath or commencement date. The 10 November notice still describes his then-pending declaration and remains historical evidence. Existing six representative records retain their original dates and verified declaration facts; exact subsequent oath and full statutory membership remain unverified.

[Official source](https://kingisland.tas.gov.au/council/know-your-council/elected-members/) | [Scoped review](../docs/releases/2026-12-16-king-island-current-member-20261216.md) | [Prior records](places/history/king-island-current-member-before-2026-12-16.json).

## 2026-12-16 - ECSA says RSVPs are essential for January candidate briefings

Scoped 16 December 2026 requirement check: the ECSA notice now states that RSVPs are essential for both sessions. The advertised dates, venues and printed times are unchanged; no registration or booking was performed.

[Official source](https://ecsa.sa.gov.au/lg-news/lg-15122026) | [Scoped review](../docs/releases/2026-12-16-sa-ecsa-briefing-rsvp-20261216.md) | [Prior records](places/history/sa-ecsa-briefing-rsvp-before-2026-12-16.json).

## 16 December 2026 - final daily election publication receipts

Twelve prior source revisions completed 36 successful exact-commit workflows, 372 local command results and live raw-byte verification of every changed file. Nine bounded commission scopes retain source-access, reader-age and current-office limits. The incoming baseline has a separate 148-file/three-workflow proof. This metadata appends only those twelve source receipts and excludes its own later deployment.

[Final report](../docs/releases/2026-12-16-daily-election-review.md) · [Normalized audit](places/sources/election-review-2026-12-16.json).

## Final Victorian results, 17 December 2026

The VEC reports [88 final districts](https://www.vec.vic.gov.au/results/2026-results/district-election-page) and [eight final regions](https://www.vec.vic.gov.au/results/2026-results/region-election-page) as of 17 December 2026, 15:46:26 (timezone not printed). The Assembly elected 63 Liberals, 11 Nationals, nine Greens, three Labor and two One Nation members. Council totals by elected member are 14 Liberals, two Nationals, nine Greens, six Labor and nine One Nation. This separates members elected on joint tickets. The [declaration schedule](https://www.vec.vic.gov.au/voting/2026-state-election/declaration-schedule) is complete. The Melton recount decision and individual district dates remain recorded.

Earlier ABC projections are in content/history/vic-2026-results-before-2026-12-17.json. Candidate, officeholder and boundary records retain their own dates. Cloud browser review remains outstanding.

## 18 December 2026 - Kempsey final ballot order and contested election

Scoped 18 December 2026 Kempsey ballot review: NSWEC now publishes all six nominated candidates in ballot paper draw order: Sydenham, Wilson, Martin, Henshaw, Jones and Irwin. Its event page was last updated 18 December 2026 at 12:02 PM; contested-election notice 3 was last updated that day at 8:39 AM. Neither update prints a timezone. The notice confirms a contested election for one Councillor on 16 January 2027. This verifies the ballot roster and order, with no declared winner or current-office transition. Henshaw has no printed ballot affiliation; none is inferred. Prior nomination observations and timetable checks retain their recorded dates, and the earlier receipt-order record is archived separately.

[Scoped review](../docs/releases/2026-12-18-kempsey-ballot-order-20261218.md).

## 18 December 2026 - Redland separate count phases and declaration monitor

Scoped 18 December 2026 result-data review: ECQ's dataset lastUpdated 2026-12-18T13:09:25.992041+10:00 reports separate preliminary 91,444 formal plus 1,405 informal (92,849 total), and primary 91,461 formal plus 1,386 informal (92,847 total), from enrolment 127,235. Both published status labels are 72.97% counted; the exact percentages remain separate in the source record. These phase totals differ by two and are neither added nor presented as one total. Declaration count remains zero and both declaration arrays are empty. No winner or current-office transition is verified. The 16 December dataset and earlier statement snapshots remain dated history; candidate checks, postal deadlines and assistance evidence are unchanged.

[Review and sources](../docs/releases/2026-12-18-redland-results-aggregate.md).

## 18 December 2026 - Walcha final ballot order and contested election

Scoped 18 December 2026 Walcha ballot review: NSWEC now publishes the three nominated candidates in ballot paper draw order: Young, Hayton and Barden. Its event page was last updated 18 December 2026 at 12:02 PM; contested-election notice 3 was last updated that day at 8:54 AM. Neither update prints a timezone. The notice confirms a contested election for one Councillor on 16 January 2027. This verifies the ballot roster and order, with no declared winner or current-office transition. Young and Hayton have no printed ballot affiliation; none is inferred. Prior nomination observations and timetable checks retain their recorded dates, and the earlier receipt-order record is archived separately.

[Scoped review](../docs/releases/2026-12-18-walcha-ballot-order-20261218.md).

## 18 December 2026 - Tenterfield A Ward unopposed declaration

Scoped 18 December 2026 Tenterfield A Ward result review: NSWEC expressly confirms that, following the close of nominations, Andrew Peterson was the sole nominated candidate and was declared elected by the Returning Officer on and from Thursday 17 December 2026. The election was uncontested, so no 16 January 2027 poll is required and no polling countdown is retained. Declaration date 17 December is recorded separately from the null polling date. The source page was last updated 17 December 2026 at 4:45 PM, without a printed timezone. The previous advertised polling timetable, nomination lodgement instructions and receipt-order candidate observation are preserved in the archived prior record. This is a declared unopposed election result; current council office-holding and any oath or first attendance have not been reviewed.

[Scoped review](../docs/releases/2026-12-18-tenterfield-unopposed-declaration-20261218.md).

## 18 December 2026 - Milngin declares John Bonson elected

Scoped 18 December 2026 declaration review: NTEC now identifies John BONSON as duly elected to the one Milngin councillor vacancy after a two-candidate contest. The notice was last updated on 17 December. It supplies no actual declaration clock or current-office commencement. The earlier scheduled 17 December 10 am milestone retains its original evidence; no actual time is inferred. The 16 December provisional first-preference snapshot remains dated history. Candidate-certification checks, count figures and current representatives are unchanged. Native notice access returned403; the official reader copy was crawled today. The council roster failed native TLS and its reader copy was yesterday, so no current-office transition is verified.

[Scoped review](../docs/releases/2026-12-18-milngin-declaration-20261218.md).

## 2026-12-18 - Bridgetown-Greenbushes official directory supplies eight current-designated member listings

Scoped 18 December 2026 native official directory review: the Bridgetown-Greenbushes councillor page positively lists eight named members, including Shire President Stephen Carstairs, Deputy President Rebecca Redman and Councillor Michael Fletcher. These independently sourced website listings replace the older March 2026 WALGA snapshot for current-directory display. The exact nine prior rows, their spellings, links and dates are retained as history; no person-identity merger, statutory vacancy count, oath, appointment or commencement date is inferred. The separately verified 18 March 2027 postal election, historical events and all clock fields remain unchanged.

[Official source](https://www.bridgetown.wa.gov.au/council/councillors.aspx) | [Scoped review](../docs/releases/2026-12-18-bridgetown-current-directory-20261218.md) | [Prior records](places/history/bridgetown-current-directory-before-2026-12-18.json).

## 18 December 2026 - Baird Ward nominated candidates in receipt order

Scoped 18 December 2026 Baird Ward nomination review: the official VEC nomination page lists KELLY, Pat followed by HOLLAND, Tony. The VEC explicitly lists candidates in the order they nominated, with the newest at the bottom, and will update the page as new nominations are processed. Nominations remain open until noon on 22 December. These are two currently published nominated candidates, not a final roster or ballot order. No party affiliation or individual nomination receipt date or time is printed, so none is assigned. No candidate contact details are republished. Existing nomination and postal-voting deadlines, the election date, prior resignation observations and their recorded checks remain. No election result or current-office transition is inferred.

[Scoped review](../docs/releases/2026-12-18-baird-nominees-20261218.md).

## 18 December 2026 - final daily election publication receipts

Seven prior source revisions completed 21 successful exact-commit workflows, 275 successful prepublication and supplemental runtime command results and native raw-byte verification of every changed file through direct custom-domain and recorded canonical-alias requests. Nine bounded jurisdiction scopes retain source-access, reader-age and current-office limits. This metadata appends only those seven source receipts and excludes its later deployment. Browser acceptance remains limited to the named tests in the pinned evidence.

[Final report](../docs/releases/2026-12-18-daily-election-review.md) · [Normalized audit](places/sources/election-review-2026-12-18.json).

## 19 December 2026 - Leah Blyth current Senate affiliation

Scoped 19 December 2026 current-party review: the official Parliamentary Handbook positively lists Leah BLYTH as a current Senator for South Australia representing One Nation. Its party-service history records One Nation from 26 November 2026 and the prior Liberal affiliation ending on that date. Only her current representative affiliation and its source check change; the exact 17 October Liberal snapshot is retained in history. Other senators and their dated checks, historical contestant affiliations, election dates and clocks are unchanged. The explicitly current record's service-end field rolls to the retrieval date and is not a resignation or term-end notice. No vacancy, nomination, new poll, oath or complete party-balance reconciliation is inferred.

[Scoped review](../docs/releases/2026-12-19-blyth-current-party.md).

## 19 December 2026 - Moree Plains by-election date confirmed for 13 February 2027

Scoped 19 December 2026 Moree Plains by-election date review: NSWEC’s official 2027 local-government expenditure-caps table expressly gives 13 February 2027 as the date of the Moree Plains election, corroborated by the official Moree Plains employment EOI welcome page (event LB2702). The table prints a capped expenditure period of 21 December 2026 to 13 February 2027 and was last updated 18 December 2026 at 1:11 PM without a timezone. This supports a date-only by-election countdown to the start of 13 February in Australia/Sydney; polling hours and the detailed nomination and voting timetable remain unverified. The earlier vacancy notice and former representative remain dated history; the other eight serving entries retain their previous checks. No nominee, final candidate roster, result or current-office transition is inferred.

[Scoped review](../docs/releases/2026-12-19-moree-election-date-20261219.md).

## 19 December 2026 - Coffs Harbour progressive first-preference count

Scoped 19 December 2026 Coffs Harbour first-preference snapshot: the native NSWEC report prints 18/12/2026 10:30:22 AM without a timezone. It records 44,770 formal votes, 2,909 informal and 47,679 total ballot papers. The displayed venue count status remains Continuing. Figures remain progressive first preferences; no elected result or current-office transition is established. The prior 2026-12-16 snapshot is retained in resultsHistory. Earlier ballot identities, nomination checks, voting status, postal deadline and provisional counting program retain their dates.

[Scoped review](../docs/releases/2026-12-19-coffs-harbour-first-preferences-20261219.md).

## 19 December 2026 - Hunters Hill South Ward progressive first-preference count

Scoped 19 December 2026 Hunters Hill South Ward first-preference snapshot: the native NSWEC report prints 18/12/2026 8:48:32 AM without a timezone. It records 3,608 formal votes, 55 informal and 3,663 total ballot papers. The displayed venue count status remains Continuing. Figures remain progressive first preferences; no elected result or current-office transition is established. The prior 2026-12-15 snapshot is retained in resultsHistory. Earlier ballot identities, nomination checks, voting status, postal deadline and provisional counting program retain their dates.

[Scoped review](../docs/releases/2026-12-19-hunters-hill-first-preferences-20261219.md).

## 2026-12-19 - Carnarvon unconfirmed minutes record Mark Young deputy selection and Declaration of Office

Scoped 19 December 2026 review: the official meeting page now links unconfirmed minutes for 15 December 2026. Item 3.1, printed page 9, records Mark Young elected unopposed as Deputy Shire President, then making his Declaration of Office before the Chief Executive Officer. Resolution OCM 03/12/26 noting the election and declaration was carried 8/0. This resolves the earlier selection-date and meeting-outcome gaps for this role while retaining the minutes' unconfirmed status. The deputy role lasts until the next ordinary elections day; the retained 2029 ward term is a separate office term. No exact ceremony time, independently checked signed declaration, other member oath or legal Commissioner-cessation date is established. Election records, ward terms and clocks are unchanged.

[Official unconfirmed minutes](https://www.carnarvon.wa.gov.au/council-meetings/ordinary-meeting-of-council/tuesday-15-december-2026-ordinary-council-meeting/278/documents/20261215-minutes-ocm-(final-draft).pdf) | [Scoped review](../docs/releases/2026-12-19-carnarvon-deputy-selection-20261219.md) | [Prior records](places/history/carnarvon-deputy-selection-before-2026-12-19.json).

## 19 December 2026 - Milngin actual declaration date and clock verified

Scoped 19 December 2026 Milngin declaration-clock review: the NT Government's Territory Stories archive identifies the deposited NTEC release as dated 17 December 2026. Its separately retrieved official indexed body says the completed declaration occurred at 10 am that morning and confirms John BONSON elected. This establishes the actual declaration's calendar date and literal clock, separately from the earlier advertised schedule. No timezone is printed, so no new offset-bearing instant is entered. The native archive metadata returned200; the declaration body was available as an official indexed copy crawled yesterday, while native NTEC pages returned403. The prior 18 December notice review and 16 December provisional count remain dated history. Candidate checks, existing scheduled instants and current representatives retain their earlier evidence; no oath or current-office commencement is verified.

[Scoped review](../docs/releases/2026-12-19-milngin-declaration-clock-20261219.md).

## 19 December 2026 - final daily election source receipts

Six source revisions are recorded after their actual 39-command checks, three exact-commit workflows and native delivery verification. The 113 prior publication records remain unchanged. This metadata revision excludes its own later receipt; native verification does not certify global browser acceptance.

[Daily review](../docs/releases/2026-12-19-daily-election-review.md) · [Normalized sources](places/sources/election-review-2026-12-19.json).

## 22 December 2026 - Baird Ward nominations closed and final ballot order

Scoped 22 December 2026 Baird Ward ballot review: the fresh native VEC event and nominations pages explicitly confirm nominations are closed. The nominations page states that the three candidates are now listed in ballot paper order: HOLLAND, Tony; MASON, Rob; KELLY, Pat. This verifies the final three-name ballot roster and order, with no declared result or current-office transition. Kelly and Holland retain their original 18 December candidate observation dates and source IDs; their current ballot status and positions are verified in the separate 22 December candidate review. Rob Mason is observed in this current review without an inferred party, nomination receipt date or time. The earlier nomination receipt-order observations are archived. Original nomination and postal-voting instants, resignation evidence, other source checks and Victoria state-election records remain unchanged.

[Scoped review](../docs/releases/2026-12-22-baird-ballot-20261222.md).

## 22 December 2026 - Redland revised count phases and declaration monitor

Scoped 22 December 2026 result-data review: ECQ's dataset lastUpdated 2026-12-22T16:59:49.759160+10:00 reports preliminary 94,403 formal plus 1,480 informal (95,883 total), and primary 92,028 formal plus 1,407 informal (93,435 total), from enrolment 127,235. The preliminary status is 75.36% counted (75.35898141234723); the primary status is 73.43% counted (73.4349825126734). These separate phase totals differ by 2,448 and are not added together. Declaration count is zero and both declaration arrays are empty. No winner or current-office transition is verified. The 18 and 16 December datasets and earlier statement snapshots remain separately dated history. Candidate records and their original checks, postal deadlines and assistance evidence remain unchanged.

[Review and sources](../docs/releases/2026-12-22-redland-results-aggregate.md).

## 22 December 2026 - Moree Plains detailed by-election timetable

Scoped 22 December 2026 Moree Plains timetable review: NSWEC now publishes the detailed timetable for the one-councillor by-election on 13 February 2027. Nominations run 4 January to noon 13 January; residential rolls, non-residential roll applications and braille applications close 4 January at 6 pm. Postal vote applications open 29 December and close 8 February at 5 pm; postal pack distribution is scheduled to begin 18 January. Early voting is scheduled from 6 February to 12 February at 6 pm; election-day hours are 8 am to 6 pm on 13 February, and postal receipt closes 26 February at 6 pm. Count completion on 1 March and declaration on 2 March are scheduled milestones, not completed events. Candidate information webinars are advertised for 11 January and 25 January at 12:30 pm. The event, enrolment notice and candidate page print no timezone for these hours. Literal hours are recorded with null timezone and no new offset-bearing countdown; the existing date-only 13 February Australia/Sydney clock remains. The original 19 December date/caps/EOI evidence, earlier vacancy history and representative checks retain their dates. No accepted nominee, final ballot, result or office transition is established.

[Scoped review](../docs/releases/2026-12-22-moree-timetable-20261222.md).

## 2026-12-22 - Gingin next ordinary election date confirmed as 16 October 2027

Scoped 22 December 2026 official-source review confirms 16 October 2027 as Gingin's next ordinary local government election date. The WA government election page, last updated 24 November 2026 and freshly retrieved today, independently confirms the date expressly named in Gingin's adopted 20 October 2026 minutes, page 61, retrieved on 21 December. This fills the prior unknown calendar date only. Polling hours and the detailed roll, nomination and postal timetable remain unverified. The 17 November decision leaving the Jason Weeks vacancy unfilled until the 2027 ordinary election, historical events and representative checks remain preserved.

[Official Gingin minutes](https://www.gingin.wa.gov.au/council-meetings/ordinary-meeting-of-council/ordinary-council-meeting-20-october-2026/278/documents/final-minutes-ocm-20261020compressedsigned.pdf) | [Scoped review](../docs/releases/2026-12-22-gingin-ordinary-date-20261222.md) | [Prior records](places/history/gingin-ordinary-date-20261222-before-2026-12-22.json).

## 22 December 2026 - Melbourne councillor countback scheduled for 18 January

Scoped 22 December 2026 Melbourne City Council countback review: the VEC notice published today schedules a councillor countback for Monday 18 January 2027. It states the extraordinary councillor vacancy arose when Kevin Louey was appointed Deputy Lord Mayor on 8 December 2026. The countback will redistribute formal votes from the October 2024 council election among remaining eligible unsuccessful candidates. It is not a fresh public poll or an open nomination round. The published countback start is 10:30 am, with the online webinar available from 10 am and a viewing link to be shared that morning. No timezone is printed for these hours, so they remain literal with null timezone; only a date-only Australia/Melbourne calendar counter is introduced. No individual eligible-participant roster, successful candidate or declared result is verified. The current council leadership directory, Kevin Louey profile and 9 December appointment article corroborate that Louey is Deputy Lord Mayor and Roshena Campbell resigned from Council following her election to the Victorian Legislative Council. The Louey role is updated with the VEC-confirmed 8 December appointment date; Campbell is archived as a former representative with December 2026 month precision because no exact resignation day is published in these sources. All other retained representative checks remain dated 2 October.

[Scoped review](../docs/releases/2026-12-22-melbourne-countback-20261222.md).

## 2026-12-22 - Ashburton extraordinary councillor election confirmed for 18 March 2027

Scoped 22 December 2026 WAEC official event review confirms the Ashburton extraordinary councillor election on 18 March 2027, for 1 Onslow Ward vacancy. The public event data publishes roll close on 20 January 2027 at 17:00 and nomination close on 2 February 2027 at 16:00 without a printed timezone or offset. These hours remain literal source values; the calendar countdown marks the start of 18 March in Perth. Polling and postal receipt hours, nomination opening, candidates and current-office changes are not established by this review.

[Official WAEC event](https://www.elections.wa.gov.au/elections/local/election/#/4022de10-d15d-4266-92ae-f785d99f7a1e/Ashburton) | [Scoped review](../docs/releases/2026-12-22-ashburton-onslow-extraordinary-20261222.md) | [Prior records](places/history/ashburton-onslow-extraordinary-20261222-before-2026-12-22.json).

## 2026-12-22 - Coorow extraordinary councillor election confirmed for 18 March 2027

Scoped 22 December 2026 WAEC official event review confirms the Coorow extraordinary councillor election on 18 March 2027, for 3 council vacancies. The public event data publishes roll close on 20 January 2027 at 17:00 and nomination close on 2 February 2027 at 16:00 without a printed timezone or offset. These hours remain literal source values; the calendar countdown marks the start of 18 March in Perth. Polling and postal receipt hours, nomination opening, candidates and current-office changes are not established by this review.

[Official WAEC event](https://www.elections.wa.gov.au/elections/local/election/#/4022de10-d15d-4266-92ae-f785d99f7a1e/Coorow) | [Scoped review](../docs/releases/2026-12-22-coorow-extraordinary-20261222.md) | [Prior records](places/history/coorow-extraordinary-20261222-before-2026-12-22.json).

## 2026-12-22 - Bridgetown-Greenbushes roll and nomination close details published

Scoped 22 December 2026 WAEC official event review adds roll and nomination close details for the separately verified Bridgetown-Greenbushes 18 March 2027 extraordinary postal election and identifies one councillor vacancy. The public event data publishes roll close on 20 January 2027 at 17:00 and nomination close on 2 February 2027 at 16:00 without a printed timezone or offset. These hours remain literal source values; the prior date-only Perth countdown and Council-appointed postal method remain unchanged. Polling and postal receipt hours, nomination opening, candidates and current-office changes are not established by this review.

[Official WAEC event](https://www.elections.wa.gov.au/elections/local/election/#/4022de10-d15d-4266-92ae-f785d99f7a1e/Bridgetown-Greenbushes) | [Scoped review](../docs/releases/2026-12-22-bridgetown-timetable-20261222.md) | [Prior records](places/history/bridgetown-timetable-20261222-before-2026-12-22.json).

## 22 December 2026 - Kempsey Shire Council future count timetable

Scoped 22 December 2026 Kempsey Shire Council count-guide review: the results website is scheduled for 16 January 2027 from 6 pm, with initial indicative results expected progressively from approximately 6:30 pm. The guide schedules a check count from 18 January to 1 February and a distribution of preferences at 9 am on 1 February. No counting is scheduled on the Sunday following election day. Postal receipt remains 29 January at 6 pm and the scheduled declaration remains 2 February; declaration depends on completed counting and any approved recount. Published hours have no printed timezone and remain literal, without new offset-bearing countdowns. These are future schedules, not completed counts, results or an office transition. Candidate, polling-date, nomination, prior voting and historical checks retain their original evidence. The count page browser title names Kiama while its visible event heading and substantive count text name Kempsey; the reviewed scope follows the visible Kempsey content.

[Scoped review](../docs/releases/2026-12-22-kempsey-count-timetable-20261222.md).

## 22 December 2026 - Walcha Council future count timetable

Scoped 22 December 2026 Walcha Council count-guide review: the results website is scheduled for 16 January 2027 from 6 pm, with initial indicative results expected progressively from approximately 6:30 pm. The guide schedules a check count from 18 January to 1 February and a distribution of preferences at 9 am on 1 February. No counting is scheduled on the Sunday following election day. Postal receipt remains 29 January at 6 pm and the scheduled declaration remains 2 February; declaration depends on completed counting and any approved recount. Published hours have no printed timezone and remain literal, without new offset-bearing countdowns. These are future schedules, not completed counts, results or an office transition. Candidate, polling-date, nomination, prior voting and historical checks retain their original evidence. The Walcha count guide repeats Kempsey pre-poll and South West Rocks pre-poll venue names. Those pre-poll venue entries are unverified and excluded from this record.

[Scoped review](../docs/releases/2026-12-22-walcha-count-timetable-20261222.md).

## 22 December 2026 - final daily election source receipts

10 source revisions are recorded after 390 successful source publication commands, 2 separate focused regressions, three exact-commit workflows per source and native delivery verification. The 119 prior publication records remain unchanged. The metadata deployment is self-excluded; native delivery does not establish browser acceptance.

[Daily review](../docs/releases/2026-12-22-daily-election-review.md) | [Normalized sources](places/sources/election-review-2026-12-22.json).

## 26 December 2026 - Redland declared result

Scoped 26 December 2026 review: ECQ declares Julie Kim Talty elected Mayor of Redland in a notice dated 24 December 2026. The summary dataset lastUpdated is 25 December 2026 at 00:40:32.486340 AEST and records one declaration. Preliminary and primary each report 96,858 votes, comprising 95,377 formal and 1,481 informal, from 127,235 enrolled voters; these separate phases are not added. No candidate vote tally or council current-office transition is inferred. Earlier count snapshots, original candidate certification, polling dates and postal deadlines are preserved. ECQ's home, event and media hubs returned HTTP403; the three official result-data endpoints returned HTTP200.

[Review](../docs/releases/2026-12-26-redland-declaration.md).

## 26 December 2026 - City of Coffs Harbour Council conditional final postal count timetable

Scoped 26 December 2026 City of Coffs Harbour Council count-guide review: the guide, last updated 24 December at 11:55 am, splits postal scrutiny on 29 December into 9 am to 4 pm for progressive count 5 and 4 pm to 6 pm for progressive count 6. Count 6 will occur after 6 pm only if postal votes are received and accepted in scrutiny between 4 pm and 6 pm. Postal receipt at 6 pm on 29 December, preference distribution at 9 am on 30 December and the 31 December declaration remain scheduled milestones. Published hours have no timezone and receive no new offset clock. The result URL currently returns a holiday service-availability page, not results; no fresh count, final result or office transition is verified. The older progressive count, candidate checks, polling/postal deadlines and historical records retain their original dates.

[Scoped review](../docs/releases/2026-12-26-nsw-coffs-count-timetable-20261226.md).

## 26 December 2026 - Hunter's Hill Council South Ward conditional final postal count timetable

Scoped 26 December 2026 Hunter's Hill Council South Ward count-guide review: the guide, last updated 24 December at 11:55 am, splits postal scrutiny on 29 December into 9 am to 4 pm for progressive count 5 and 4 pm to 6 pm for progressive count 6. Count 6 will occur after 6 pm only if postal votes are received and accepted in scrutiny between 4 pm and 6 pm. Postal receipt at 6 pm on 29 December, preference distribution at 9 am on 30 December and the 31 December declaration remain scheduled milestones. Published hours have no timezone and receive no new offset clock. The result URL currently returns a holiday service-availability page, not results; no fresh count, final result or office transition is verified. The older progressive count, candidate checks, polling/postal deadlines and historical records retain their original dates.

[Scoped review](../docs/releases/2026-12-26-nsw-hunters-hill-count-timetable-20261226.md).

## 26 December 2026 - Bass Coast Shire Council, Bunurong Ward countback scheduled for 18 January

Scoped 26 December 2026 Bass Coast Shire Council, Bunurong Ward review: VEC confirms a councillor vacancy following Mat Morgan's resignation and schedules a countback on 18 January 2027 at 16:00, with the viewing webinar available from 15:30. The countback redistributes formal October 2024 council-election votes among remaining eligible unsuccessful candidates; it is not an open nomination round or a fresh public poll. The printed hours have no timezone and remain literal with no offset-bearing clock. No eligible-participant roster, replacement or declared result is verified. The VEC notice gives 17 December 2026 as the resignation day. VEC’s council profile still lists the departing person under Current councillors despite its explicit Current vacancies notice. The focused vacancy evidence is retained with this source conflict. Other representatives and historical contestants retain their original checks and records.

[Scoped review](../docs/releases/2026-12-26-bass-coast-bunurong-countback-20261226.md).

## 26 December 2026 - Bass Coast Shire Council, Western Port Ward countback scheduled for 18 January

Scoped 26 December 2026 Bass Coast Shire Council, Western Port Ward review: VEC confirms a councillor vacancy following Rochelle Halstead's resignation and schedules a countback on 18 January 2027 at 12:30, with the viewing webinar available from 12:00. The countback redistributes formal October 2024 council-election votes among remaining eligible unsuccessful candidates; it is not an open nomination round or a fresh public poll. The printed hours have no timezone and remain literal with no offset-bearing clock. No eligible-participant roster, replacement or declared result is verified. The exact council resignation day is not verified; the parliamentary election referenced by VEC on 15 December is not substituted for it. VEC’s council profile still lists the departing person under Current councillors despite its explicit Current vacancies notice. The focused vacancy evidence is retained with this source conflict. Other representatives and historical contestants retain their original checks and records.

[Scoped review](../docs/releases/2026-12-26-bass-coast-western-port-countback-20261226.md).

## 26 December 2026 - Macedon Ranges Shire Council, West Ward countback scheduled for 18 January

Scoped 26 December 2026 Macedon Ranges Shire Council, West Ward review: VEC confirms a councillor vacancy following Kate Kendall's resignation and schedules a countback on 18 January 2027 at 14:30, with the viewing webinar available from 14:00. The countback redistributes formal October 2024 council-election votes among remaining eligible unsuccessful candidates; it is not an open nomination round or a fresh public poll. The printed hours have no timezone and remain literal with no offset-bearing clock. No eligible-participant roster, replacement or declared result is verified. Council received formal notice of Kendall’s resignation on 16 December; a separate effective departure day is not verified. The parliamentary election referenced by VEC on 15 December is a different stage. VEC’s council profile still lists the departing person under Current councillors despite its explicit Current vacancies notice. The focused vacancy evidence is retained with this source conflict. Other representatives and historical contestants retain their original checks and records. The council notice-receipt detail retains its 23 December reader check; a fresh 26 December council request returned403 and was not retried.

[Scoped review](../docs/releases/2026-12-26-macedon-ranges-west-countback-20261226.md).

## 26 December 2026 - Moorabool Shire Council countback scheduled for 18 January

Scoped 26 December 2026 Moorabool Shire Council review: VEC confirms a councillor vacancy following Jarrod James Bingham's resignation and schedules a countback on 18 January 2027 at 11:30, with the viewing webinar available from 11:00. The countback redistributes formal October 2024 council-election votes among remaining eligible unsuccessful candidates; it is not an open nomination round or a fresh public poll. The printed hours have no timezone and remain literal with no offset-bearing clock. No eligible-participant roster, replacement or declared result is verified. The exact council resignation day is not verified; the parliamentary election referenced by VEC on 15 December is not substituted for it. VEC’s council profile still lists the departing person under Current councillors despite its explicit Current vacancies notice. The focused vacancy evidence is retained with this source conflict. The event notice misprints 15 January 2026 in its vacancy-cause paragraph while the event body says 15 December; neither is assigned as a council resignation day. Other representatives and historical contestants retain their original checks and records.

[Scoped review](../docs/releases/2026-12-26-moorabool-countback-20261226.md).

## 26 December 2026 - WA March extraordinary elections nomination opening

Scoped 26 December 2026 review: WAEC's official March extraordinary-election hub confirms nominations open on 26 January 2027 for Ashburton Onslow Ward, Coorow and Bridgetown-Greenbushes. The published opening is a calendar date only; no hour, timezone or offset is printed. Existing 18 March election dates, roll and nomination-closing fields, candidates and current representatives retain their original checks. No new offset-bearing clock is created.

[Review](../docs/releases/2026-12-26-wa-march-nominations-open-20261226.md).

## 26 December 2026 - Palmerston current Deputy Mayor and councillor roles

Scoped 26 December 2026 official current-role review: City of Palmerston's current roster and linked individual profiles identify Sarah Henderson as Deputy Mayor and Wayne Bayliss as Councillor. The two earlier role objects are archived exactly. No deputy-selection, oath or role-commencement date is printed, and the profiles' 2025 councillor election/re-election years are not substituted for such dates. The other five representative records and every election/candidate/vacancy/timetable record retain their earlier checks.

[Review](../docs/releases/2026-12-26-palmerston-current-roles-20261226.md).

## 26 December 2026 - Bathurst leadership roles corrected from retained 23 December evidence

Implemented 26 December 2026 from retained official Bathurst evidence last verified on 23 December: Ben Fry is Mayor, Sophie Wright is Deputy Mayor and Robert Taylor is Councillor. The official 16 September 2026 minutes, resolution ORD2026-237, record the selection of Fry and Wright that day. Taylor's councillor term start is not established here. A 26 December native roster refresh returned HTTP403; these roles and source checks retain 23 December and are not claimed as freshly verified. The three earlier role objects are archived. All other representatives, their original checks and historical election records remain unchanged; no new poll, nomination, councillor vacancy or start day is inferred.

[Review](../docs/releases/2026-12-26-bathurst-retained23-leadership-20261226.md).

## 26 December 2026 - final daily election source receipts

10 source revisions are recorded after 390 successful source publication commands, 11 focused regression executions recorded in saved build logs, 0 separately recorded full-site QA command attempts and 10 exact-parent punctuation comparisons (20 actual QA executions), three exact-commit workflows per source and native delivery verification. The 129 prior publication records remain unchanged. The metadata deployment is self-excluded; native delivery does not establish browser acceptance.

[Daily review](../docs/releases/2026-12-26-daily-election-review.md) | [Normalized sources](places/sources/election-review-2026-12-26.json).

## 27 December 2026 - Redland mayoral result and handover

ECQ declared Julie Kim Talty elected on 24 December 2026. Julie Talty received 21.73% of first preferences. After preferences, Talty received 25,288 votes and Melissa Millar received 24,227. Council lists Julie Talty as Mayor-elect. It plans to swear her in at a Declaration of Office ceremony in early January 2027. ECQ recorded 96,858 returned ballots from 127,235 enrolled voters (76.13% turnout). Checked 27 December 2026. The exact ceremony date and commencement in office remain unverified.

[Sources and scope](../docs/releases/2026-12-27-mayor-redland.md).

## 27 December 2026 - A by-election for Redland City Division 6

Julie Talty’s election as Mayor triggers a by-election for the Division 6 councillor vacancy. Only eligible Division 6 voters can take part. Council and ECQ will organise the by-election in early 2027. They have yet to announce polling and nomination dates. Checked 27 December 2026. No countdown is active.

[Sources and scope](../docs/releases/2026-12-27-division6-redland.md).

## 27 December 2026 - Coorow councillors and three vacancies

The Shire of Coorow lists Colin Hassell as President, Durwin Melbin as Deputy President and Gene Hannington and Dirk Gericke as councillors. The Western Australian Electoral Commission lists three council vacancies for the extraordinary election on 18 March 2027.

[Review](../docs/releases/2026-12-27-coorow.md).

## 27 December 2026 - National election review

Three source releases passed checks and matched the deployed files. Cloud browser review remains outstanding. [Review, source gaps and deployment links](../docs/releases/2026-12-27-daily-election-review.md).

## 28 December 2026 - Onslow Ward postal election and Ashburton roster

Onslow Ward is vacant. The Returning Officer must receive postal votes by 6 pm AWST on Thursday 18 March 2027. The elected councillor’s term ends on 16 October 2027.

[Review](../docs/releases/2026-12-28-ashburton-onslow.md).

## 28 December 2026 - Moree Plains candidate briefings

Moree Plains Shire Council will explain the role of a councillor on 5 January 2027 from 6 pm to 7 pm, 7 January from 1 pm to 2 pm and 11 January from 6 pm to 7 pm. Anyone considering nomination can attend at Council Chambers, Level 1, 30 Heber St, Moree, without registering. For Microsoft Teams access, the council asks people to register their interest by email through its 23 December notice.

[Review](../docs/releases/2026-12-28-moree-plains-candidate-briefings.md).

## 28 December 2026 - South Australian council enrolment and ballot delivery

Enrolment for South Australian council elections closes at 5 pm on Monday 4 January 2027 for both the state and council rolls. ECSA will mail ballot packs from 11 to 17 March 2027.

[Review](../docs/releases/2026-12-28-sa-council-roll-close.md) | [Official timetable](https://www.ecsa.sa.gov.au/lg-news/lg-08072026).

## 28 December 2026 - National election review

Three source releases passed checks and matched the deployed files. Cloud browser review remains outstanding. [Review, source gaps and deployment links](../docs/releases/2026-12-28-daily-election-review.md).

## 29 December 2026 - Coffs Harbour provisional first preferences

On 29 December 2026, the NSW Electoral Commission reported 47,943 ballot papers for Coffs Harbour, including 45,026 formal votes and 2,917 informal votes. First preferences are provisional. No winner has been declared.

[Review](../docs/releases/2026-12-29-coffs-harbour-first-preferences.md).

## 29 December 2026 - Hunters Hill South Ward provisional first preferences

On 29 December 2026, the NSW Electoral Commission reported 3,689 ballot papers for Hunters Hill South Ward, including 3,634 formal votes and 55 informal votes. First preferences are provisional. No winner has been declared.

[Review](../docs/releases/2026-12-29-hunters-hill-first-preferences.md).

## 29 December 2026 - Knox City Council, Baird Ward postal voting deadline

Baird Ward voters must post or hand deliver their ballot by 6 pm Melbourne time on Friday 5 February 2027.

[Review](../docs/releases/2026-12-29-vic-baird-postal-calendar.md) | [Official timetable](https://www.vec.vic.gov.au/voting/current-elections/knox-city-council-baird-ward-by-election).

## 29 December 2026 - South Australian council ballot order, candidate profiles and counting

For contested South Australian council elections, ECSA will draw the ballot order at 9 am on Wednesday 10 February 2027. Candidate profiles are due online by Tuesday 23 February 2027. Scrutiny and counting begin at 9 am on Saturday 10 April 2027.

[Review](../docs/releases/2026-12-29-sa-council-scrutiny.md) | [ECSA timetable](https://ecsa.sa.gov.au/parties-and-candidates/council-elections).

## 29 December 2026 - Walcha Council early voting venues

Early voting at Walcha Council Chambers, 2 Hamilton Street, runs from 9 am to 4:30 pm daily from Monday 11 to Friday 15 January 2027.

[Review](../docs/releases/2026-12-29-walcha-early-voting-venues.md).

## 29 December 2026 - Kempsey Shire Council early voting venues

Early voting in Kempsey starts at 8:30 am on Saturday 9 January 2027 and each weekday from 11 to 15 January. Both venues are closed on Sunday 10 January.

[Review](../docs/releases/2026-12-29-kempsey-early-voting-venues.md).

## 29 December 2026 - National election review

Six source releases passed checks and matched the deployed files. Cloud browser review remains outstanding. [Review, source gaps and deployment links](../docs/releases/2026-12-29-daily-election-review.md).

## 30 December 2026 - Coffs Harbour completed first preference count

On 30 December the NSW Electoral Commission completed the first preference count for Coffs Harbour. Of 47,943 ballot papers, 45,025 were formal and 2,918 informal. No final distribution or declaration was verified.

[Review](../docs/releases/2026-12-30-coffs-harbour-first-preferences.md).

## 30 December 2026 - Hunters Hill South Ward final preference distribution

The NSW Electoral Commission’s final distribution on 30 December lists Nick Yap as elected in Hunters Hill South Ward with 1,767 votes to Stephanie Timp’s 1,655. A further 212 votes were exhausted. The written declaration and start in office remain unverified.

[Review](../docs/releases/2026-12-30-hunters-hill-first-preferences.md).

## 30 December 2026 - Moree Plains nomination office and deposit

Moree Plains nominations must be lodged in person at Moree Showground, 25 McElhone Street, from Monday 4 January until noon on Wednesday 13 January 2027.

[Review](../docs/releases/2026-12-30-moree-plains-nomination-lodgement.md).

## 30 December 2026 - South Australian council candidate profiles and nomination deadline

Candidates must include a profile of up to 1,000 characters with their nomination. ECSA will publish profiles online by Tuesday 23 February 2027.

[Review](../docs/releases/2026-12-30-sa-council-profiles.md) | [ECSA nomination notice](https://www.ecsa.sa.gov.au/lg-news/notices-10122026) | [ECSA timetable](https://ecsa.sa.gov.au/parties-and-candidates/council-elections).

## 30 December 2026 - Ginninderra and the ACT Assembly

Peter Cain changed his affiliation from the Canberra Liberals to independent on 28 November 2026. He continues to represent Ginninderra. The ACT Legislative Assembly has 10 Labor, 7 Liberal, 4 Green and 4 independent members.

[Review](../docs/releases/2026-12-30-act-ginninderra-affiliation.md).

## 30 December 2026 - National election review

Five source releases passed checks and matched the deployed files. Cloud browser review remains outstanding. [Review, source gaps and deployment links](../docs/releases/2026-12-30-daily-election-review.md).

## 31 December 2026 - Coffs Harbour preference distribution

The NSW Electoral Commission’s final distribution for Coffs Harbour lists Sam Johnston as elected with 18,272 votes to Sarah Rose’s 16,255. A further 10,498 votes were exhausted. The formal declaration was unverified at the 31 December check.

[Review](../docs/releases/2026-12-31-coffs-harbour-distribution.md).

## 31 December 2026 - Hunters Hill South Ward declaration

The returning officer declared Nick Yap elected to Hunters Hill South Ward at 11:04 am on 31 December 2026. The final count was 1,767 votes for Yap and 1,655 for Stephanie Timp, with 212 exhausted votes.

[Review](../docs/releases/2026-12-31-hunters-hill-declaration.md).

## 31 December 2026 - Kempsey Shire Council election day polling places

Kempsey has 15 polling places open from 8 am to 6 pm on Saturday 16 January 2027.

[Review](../docs/releases/2026-12-31-kempsey-polling-places.md).

## 31 December 2026 - Walcha Council election day polling places

Walcha has two polling places open from 8 am to 6 pm on Saturday 16 January 2027.

[Review](../docs/releases/2026-12-31-walcha-polling-places.md).

## 31 December 2026 - Hunter's Hill Council deputy mayor

The council lists Tatyana Virgara as Deputy Mayor and Julia Prieston as a councillor. Both represent South Ward.

[Review](../docs/releases/2026-12-31-hunters-hill-deputy-mayor.md).

## 31 December 2026 - Baird Ward ballot hand delivery

Baird Ward voters can hand deliver completed ballots to the election manager at the Alice Johnson Children and Family Centre in Fairpark Reserve, 1A Park Boulevard, Ferntree Gully.

[Review](../docs/releases/2026-12-31-knox-baird-ballot-delivery.md).

## 31 December 2026 - National election review

Six source releases passed checks and matched the deployed files. Cloud browser review remains outstanding. [Review, source gaps and deployment links](../docs/releases/2026-12-31-daily-election-review.md).

## 1 January 2027 - Coffs Harbour declaration

The returning officer declared Sam Johnston elected to the City of Coffs Harbour Council at 6:42 pm on 31 December 2026. The final count was 18,272 votes for Johnston and 16,255 for Sarah Rose, with 10,498 exhausted votes.

[Review](../docs/releases/2027-01-01-coffs-harbour-declaration.md).

## 1 January 2027 - Bridgetown-Greenbushes close of poll

The Bridgetown-Greenbushes postal poll for one council seat closes at 6 pm AWST on Thursday 18 March 2027.

[Review](../docs/releases/2027-01-01-bridgetown-poll-close.md).

## 1 January 2027 - Western Australia ordinary council elections

Western Australia’s next ordinary council elections are on Saturday 16 October 2027.

[Review](../docs/releases/2027-01-01-wa-ordinary-election.md).

## 1 January 2027 - National election review

Three source releases passed checks and matched the deployed files. Cloud browser review remains outstanding. [Review, source gaps and deployment links](../docs/releases/2027-01-01-daily-election-review.md).
