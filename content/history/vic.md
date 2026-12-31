# Victoria history

This markdown file powers the generated P4A history page for Victoria. Edit the JSON block, then rerun `tools/build-state-sites.ps1`.

```json history-data
{
  "order": 2,
  "slug": "vic",
  "stateName": "Victoria",
  "shortName": "VIC",
  "stateType": "State",
  "researchRun": "2026-05-08",
  "researchTimezone": "Australia/Brisbane",
  "researchStatus": "Historical outline checked against Parliament of Victoria, National Museum of Australia, Parliament of Australia and AIATSIS sources. Treat as a research snapshot for authorised agents to refresh.",
  "summary": "Victoria is the reform pressure-cooker: Port Phillip separation, gold-rush democracy, the secret ballot, strong party government and modern upper-house proportional politics.",
  "differenceHint": "Victoria carries the secret ballot and Eureka as civic myths with real institutional consequences.",
  "basicThesis": "The basic Victorian story is separation from NSW, gold-rush pressure, responsible government and a strong identity around democratic reform.",
  "advancedThesis": "The advanced Victorian story is how electoral procedure, protest, party organisation and upper-house redesign changed the machinery of representation.",
  "themes": [
    {
      "id": "first-peoples",
      "label": "First Peoples"
    },
    {
      "id": "colonial-formation",
      "label": "Colonial formation"
    },
    {
      "id": "parliament",
      "label": "Parliament"
    },
    {
      "id": "franchise",
      "label": "Voting rights"
    },
    {
      "id": "federation",
      "label": "Federation"
    },
    {
      "id": "electoral-system",
      "label": "Electoral system"
    },
    {
      "id": "reform",
      "label": "Reform"
    },
    {
      "id": "crisis",
      "label": "Crisis"
    },
    {
      "id": "contemporary",
      "label": "Contemporary politics"
    }
  ],
  "events": [
    {
      "id": "vic-first-peoples",
      "sortYear": -60000,
      "dateLabel": "Before 1835",
      "period": "Deep time",
      "level": "basic",
      "themes": [
        "first-peoples"
      ],
      "title": "First Peoples govern the south-east",
      "summary": "The lands now called Victoria are Country for many First Peoples, including Kulin nations around Naarm/Melbourne.",
      "advanced": "Victorian civic history needs to acknowledge that colonial separation did not create the first political order on the land.",
      "difference": "Victoria has a compact geography but very dense layers of Country, treaty debate and urban colonial expansion.",
      "sources": [
        {
          "label": "AIATSIS Map of Indigenous Australia",
          "url": "https://aiatsis.gov.au/explore/map-indigenous-australia"
        }
      ]
    },
    {
      "id": "vic-1851-separation",
      "sortYear": 1851,
      "dateLabel": "1 July 1851",
      "period": "Colonial formation",
      "level": "basic",
      "themes": [
        "colonial-formation",
        "parliament"
      ],
      "title": "Victoria separates from NSW",
      "summary": "The Port Phillip District separated from NSW and became the colony of Victoria.",
      "advanced": "The first Victorian Legislative Council was unicameral, and it helped draft the Constitution that later created a two-house Parliament.",
      "difference": "Victoria begins as a breakaway from Sydney rule, which gives its state story a strong self-government tone.",
      "sources": [
        {
          "label": "Parliament of Victoria - Legislative Council 1851 to 1856",
          "url": "https://www.parliament.vic.gov.au/about/history-and-heritage/people-who-shaped-parliament/legislative-council-1851-1856/"
        }
      ]
    },
    {
      "id": "vic-1854-eureka",
      "sortYear": 1854,
      "dateLabel": "1854",
      "period": "Colonial formation",
      "level": "basic",
      "themes": [
        "crisis",
        "franchise"
      ],
      "title": "Eureka turns goldfields grievance into democratic pressure",
      "summary": "The Eureka Stockade became a defining conflict over licensing, representation and colonial authority.",
      "advanced": "Eureka is not the whole story of Victorian democracy, but it became a durable symbol of political accountability and resistance to arbitrary power.",
      "difference": "Victoria has one of Australia's strongest protest-to-democracy origin myths.",
      "sources": [
        {
          "label": "National Museum of Australia - Eureka Stockade",
          "url": "https://digital-classroom.nma.gov.au/defining-moments/eureka-stockade"
        }
      ]
    },
    {
      "id": "vic-1856-parliament",
      "sortYear": 1856,
      "dateLabel": "1856",
      "period": "Responsible government",
      "level": "basic",
      "themes": [
        "parliament",
        "electoral-system"
      ],
      "title": "Responsible government and the secret ballot arrive",
      "summary": "Victoria elected its first Parliament under the secret ballot in 1856.",
      "advanced": "The secret ballot reduced coercion and became known internationally as the Australian ballot, a procedural reform with global influence.",
      "difference": "Victoria is crucial in any cyber-republic simulator because ballot design itself is part of democratic architecture.",
      "sources": [
        {
          "label": "Parliament of Victoria - Legislative Council 1851 to 1856",
          "url": "https://www.parliament.vic.gov.au/about/history-and-heritage/people-who-shaped-parliament/legislative-council-1851-1856/"
        },
        {
          "label": "Parliament of Victoria - Victorian Constitution",
          "url": "https://www.parliament.vic.gov.au/about/how-parliament-works/constitution"
        }
      ]
    },
    {
      "id": "vic-1901-federation",
      "sortYear": 1901,
      "dateLabel": "1 January 1901",
      "period": "Federation",
      "level": "basic",
      "themes": [
        "federation"
      ],
      "title": "Victoria becomes a state",
      "summary": "Victoria entered the Commonwealth as a state at Federation.",
      "advanced": "Melbourne served as the temporary federal capital while Canberra was being built, keeping Victoria close to the early Commonwealth state.",
      "difference": "Victoria links state identity to the early national parliament more directly than most states.",
      "sources": [
        {
          "label": "Parliament of Australia democracy chronology",
          "url": "https://www.aph.gov.au/About_Parliament/Parliamentary_departments/Parliamentary_Library/pubs/rp/rp1920/ChronologyAustralianDemocracy"
        },
        {
          "label": "Parliament of Victoria - Victorian Constitution",
          "url": "https://www.parliament.vic.gov.au/about/how-parliament-works/constitution"
        }
      ]
    },
    {
      "id": "vic-1908-women",
      "sortYear": 1908,
      "dateLabel": "1908",
      "period": "Voting rights",
      "level": "advanced",
      "themes": [
        "franchise"
      ],
      "title": "Women win the state vote",
      "summary": "Victorian women gained the right to vote in state elections later than women in South Australia and Western Australia.",
      "advanced": "This timing matters because reform reputations are uneven: Victoria was early on the secret ballot but late on women's state suffrage.",
      "difference": "Victoria is a useful reminder that no state is simply progressive or conservative across every axis.",
      "sources": [
        {
          "label": "Parliament of Victoria - Victorian Constitution",
          "url": "https://www.parliament.vic.gov.au/about/how-parliament-works/constitution"
        }
      ]
    },
    {
      "id": "vic-upper-house-reform",
      "sortYear": 2003,
      "dateLabel": "2003 to 2006",
      "period": "Modern reform",
      "level": "advanced",
      "themes": [
        "parliament",
        "electoral-system",
        "reform"
      ],
      "title": "Upper-house reform reshapes accountability",
      "summary": "Reforms changed the Legislative Council into a proportional, region-based chamber from the 2006 election.",
      "advanced": "The change made the upper house less likely to be controlled automatically by the lower-house winner and more likely to review, bargain and amend.",
      "difference": "Victoria is a strong case for modelling bicameral checks under proportional representation.",
      "sources": [
        {
          "label": "Parliament of Victoria - Victorian Constitution",
          "url": "https://www.parliament.vic.gov.au/about/how-parliament-works/constitution"
        }
      ]
    },
    {
      "id": "vic-modern-split",
      "sortYear": 2022,
      "dateLabel": "2020s",
      "period": "Contemporary politics",
      "level": "basic",
      "themes": [
        "contemporary",
        "parliament"
      ],
      "title": "Strong executive government meets a plural upper house",
      "summary": "Modern Victorian politics shows how a strong lower-house government can still face a more plural upper house.",
      "advanced": "This split is important for explaining why one election result can produce two different negotiation environments.",
      "difference": "Victoria lets P4A compare executive strength with review-house complexity.",
      "sources": [
        {
          "label": "Parliament of Victoria - Victorian Constitution",
          "url": "https://www.parliament.vic.gov.au/about/how-parliament-works/constitution"
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "AIATSIS Map of Indigenous Australia",
      "url": "https://aiatsis.gov.au/explore/map-indigenous-australia"
    },
    {
      "label": "Parliament of Victoria - Legislative Council 1851 to 1856",
      "url": "https://www.parliament.vic.gov.au/about/history-and-heritage/people-who-shaped-parliament/legislative-council-1851-1856/"
    },
    {
      "label": "National Museum of Australia - Eureka Stockade",
      "url": "https://digital-classroom.nma.gov.au/defining-moments/eureka-stockade"
    },
    {
      "label": "Parliament of Victoria - Victorian Constitution",
      "url": "https://www.parliament.vic.gov.au/about/how-parliament-works/constitution"
    },
    {
      "label": "Parliament of Australia democracy chronology",
      "url": "https://www.aph.gov.au/About_Parliament/Parliamentary_departments/Parliamentary_Library/pubs/rp/rp1920/ChronologyAustralianDemocracy"
    }
  ],
  "sortingNotes": [
    "sortYear is numeric so ancient, approximate and modern events can be sorted without parsing date labels.",
    "level basic is the plain public path. level advanced is for constitutional, electoral and institutional detail.",
    "themes allow the page controls and future agents to group history by topic.",
    "Every event should keep at least one source link."
  ]
}
```


## Scoped current-civic review, 23 October 2026

All127currentmembers/electorates/partiesmatchofficialCSV; Brunswickvacancyretained. CandidateHelpernowavailable; state nominations4Nov09:00–9Nov12:00Melbourne, poll28Nov. Sevennamedcouncileventshistory/processadded, includingOctoberBeale/Lockwood/Briarsresults andKinglakenominations27Octnoon/postalclose4Dec18:00. Candidatecampaign/legalchecksretainolderdates.

This is a later current-civic research note; the historical-outline research date above is unchanged. See [the refresh report](../../docs/releases/2026-10-23-state-research-refresh.md) and retained prior overview snapshots.

## Scoped current-civic review, 29 October 2026

[VEC's Kinglake Ward notice](https://www.vec.vic.gov.au/voting/current-elections/murrindindi-shire-council-kinglake-ward-by-election) records Jordyn Princi elected unopposed on 28 October at 10 am Melbourne time (AEDT). No ward vote is required. The national council/ward records and existing Victoria atlas were reconciled; the superseded December timetable and prior vacancy remain in the council history snapshots. The declaration is not evidence of any future candidacy, and no vote count is invented.

The state election remains 28 November; nominations open 4 November at 9 am and close 9 November at noon Melbourne time. Parliament composition and individual campaign-source checks retain their earlier dates. The historical-outline JSON and its research date are unchanged. Exact pre-change overview data is retained in [the baseline snapshot](state-research-before-2026-10-29.json). See [the 30 October release record](../../docs/releases/2026-10-30-election-notices.md) for the combined reconciliation's checks, limits and delivery status.

## Focused candidate announcement review, 1 November 2026

The [Australian Democrats' official announcement dated 27 October](https://vic.democrats.org.au/posts/meet-our-candidates-for-the-2026-victorian-election/) establishes 12 announced candidates across six Council regions. These were added to the election directory and atlas on 1 November. No VEC nomination, Council ticket order or registered ballot label is inferred. Other candidates retain their own source-check dates; this is not a complete candidate review. The full previous canonical record is retained in [the baseline snapshot](../archive/vic-candidates-before-2026-11-01.json).

The Liberal-authorised [Our Plan directory](https://ourplan.au/find-your-candidate/) also explicitly lists Toby Wooldridge for Croydon, checked 1 November. Announcement date remains unknown. The older Hutchinson and Collins records carry reported-status discrepancy notes pending explicit primary confirmation; no new nomination or withdrawal status is inferred.

## Scoped election counting review, 28 November 2026

The [VEC election hub](https://www.vec.vic.gov.au/voting/2026-state-election) confirms counting has started. Separate [Assembly](https://www.vec.vic.gov.au/results/2026-results/district-election-page) and [Council](https://www.vec.vic.gov.au/results/2026-results/region-election-page) progressive results are linked. No winner or change of office is inferred; candidates, historical results and Parliament records retain their dates. Superseded phase/timeline facts are retained in [the scoped snapshot](vic-counting-before-2026-11-28.json).

## Scoped Morwell statement review, 29 November 2026

The VEC reported on 29 November that 21 voters enrolled in Morwell District were issued Narracan lower-house ballot papers at one issuing point at Newborough East on 28 November. The error lasted about 45 minutes after voting opened and was corrected. The VEC said those papers could not be traced once placed in the sealed ballot box and it would continue monitoring the Morwell and Narracan counts. [Official statement](https://www.vec.vic.gov.au/about-us/media/media-releases/media-statement-from-the-victorian-electoral-commissioner-29-nov). The counting status and original candidate, ballot and officeholder source dates are unchanged. This appends a notice; no earlier event or source record was removed.

## 2 December 2026 · Baird candidate information session

Scoped 2 December 2026 information-session review: the VEC publishes an online candidate information session at 6 pm on Tuesday 8 December 2026 and now provides a Microsoft Teams registration link, listed under Sources. The source prints no session timezone, so no session countdown is introduced. This is an information session, separate from nomination, accepted candidacy and polling. Existing election milestones and their earlier evidence remain unchanged.

[VEC official page](https://www.vec.vic.gov.au/voting/current-elections/knox-city-council-baird-ward-by-election) · [Scoped review](../../docs/releases/2026-12-02-baird-information-session.md) · [Prior records](../../content/places/history/baird-information-session-before-2026-12-02.json).

## 12 December 2026 - Baird Ward postal redirection and accessible-ballot deadlines

The VEC Baird Ward page gives two imminent postal-assistance deadlines: ballot-pack redirection applications close at 5 pm on Monday 14 December 2026, and large-print or braille ballot-pack registrations close at 5 pm on Tuesday 15 December 2026. Redirection is offered for electors who will be away when packs are mailed or whose mailing address has changed since the roll closed. Large-print or braille packs are for electors who are blind or have low vision; an existing registration does not need to be repeated. The page prints no timezone for these two cutoffs, so their hours remain literal and receive no new countdown. Existing election and nomination instants, candidates and earlier session observations retain their sources.

[Official source](https://www.vec.vic.gov.au/voting/current-elections/knox-city-council-baird-ward-by-election) · [Scoped review](../../docs/releases/2026-12-12-baird-voter-assistance-deadlines.md) · [Prior records](../../content/places/history/baird-voter-assistance-deadlines-before-2026-12-12.json).

## 14 December 2026 - Nine further Victorian district declarations and four elected names

VEC now confirms 21 of 88 districts declared, up from 12 in the incoming 14 December snapshot. Individual result pages verify the nine new elected names and supply four names that were previously null. All thirteen completed declarations are dated 14 December in the official schedule. Council regions remain 0 of 8 declared. ABC projections and pre-election officeholder archives stay separate.

[Official VEC summary](https://www.vec.vic.gov.au/results/2026-results/district-election-page) · [Scoped report](../../docs/releases/2026-12-14-vic-declarations.md) · [Prior complete snapshot](../../content/history/vic-results-before-21-declarations-2026-12-14.json).

## 14 December 2026 - Baird nominations open and ballot redirection closed

Scoped 14 December 2026 Baird Ward review: the VEC explicitly states nominations are open until noon 22 December and ballot-pack redirection applications have closed. This is a positive source confirmation, not a clock-only closure. Large-print or braille registrations retain the previously recorded 15 December 5 pm cutoff with no printed timezone. Original nomination instants, source checks, candidates, election timing and earlier information-session observations remain.

[Official source](https://www.vec.vic.gov.au/voting/current-elections/knox-city-council-baird-ward-by-election) · [Scoped review](../../docs/releases/2026-12-14-baird-status-20261214.md) · [Prior records](../../content/places/history/baird-status-20261214-before-2026-12-14.json).

## Victoria count update, 15 December 2026

The [completed VEC schedule](https://www.vec.vic.gov.au/voting/2026-state-election/declaration-schedule) adds 33 districts to the 21 previously recorded. There are 54 completed declarations and 34 outstanding. The [district summary](https://www.vec.vic.gov.au/results/2026-results/district-election-page) and [region summary](https://www.vec.vic.gov.au/results/2026-results/region-election-page) still show 14 December at 22:11:09 with 21 named Assembly members and zero declared regions. The 33 district results were checked individually. No names were inferred. [ABC reported the Melton recount request was declined](https://www.abc.net.au/news/2026-12-14/one-nation-matthew-katselis-refused-recount-vic-election-melton/107498982).

[ABC projections](https://www.abc.net.au/news/elections/vic/2026/results) at 10:35 am AEDT remain Coalition 74, Greens 9, Labor 3, One Nation 2 and Others 0. All 88 seats are projected with 91.2% counted. Official counting continues.

The snapshot before this change is in content/history/vic-2026-results-before-2026-12-15.json. Only the home, Victoria, election and 33 affected district result panels changed. Earlier officeholders, candidate history, map boundaries and source dates are preserved. Cloud browser verification is outstanding.

## 15 December 2026 - Victoria completed declarations rise to 79

VEC completed declarations now total 79 of 88 districts, up from 54 in the incoming snapshot. The 25 additional completed declarations are dated 15 December in the official schedule. The delayed results summary remains 21 of 88 at 14 December 22:11:09; no elected-member names could be verified from the 58 pending-name district pages. Known names and unknowns, ABC projections, the Melton recount observation, current-office archives and upper-house results remain separate and unchanged.

[Official VEC summary](https://www.vec.vic.gov.au/voting/2026-state-election/declaration-schedule) · [Scoped report](../../docs/releases/2026-12-15-vic-declarations.md) · [Prior complete snapshot](../../content/history/vic-results-before-79-declarations-2026-12-15.json).

## Victoria count update, 16 December 2026

The [VEC completed schedule](https://www.vec.vic.gov.au/voting/2026-state-election/declaration-schedule) lists 86 districts. Croydon and Sydenham remain scheduled. [District results](https://www.vec.vic.gov.au/results/2026-results/district-election-page) updated 15 December at 20:18:07 identify 82 members, confirmed against individual records. Liberal 57, The Nationals 11, The Greens 9, Australian Labor Party 3 and One Nation Victoria 2. Four declarations on 16 December await names in the results pages. They are Sunbury, Kororoit, Yan Yean and Ripon. The [Council](https://www.vec.vic.gov.au/results/2026-results/region-election-page) has no declared regions. Official counting continues.

[ABC projections](https://www.abc.net.au/news/elections/vic/2026/results) at 9:28 am AEDT remain Coalition 74, Greens 9, Labor 3, One Nation 2 and Others 0 with 91.2% counted. The earlier Melton recount note is preserved.

The previous snapshot is in content/history/vic-2026-results-before-2026-12-16.json. The three main results panels and 65 district pages changed. Earlier confirmed names, officeholders, candidate history and boundaries retain their source dates. Cloud browser verification is outstanding.

## 16 December 2026 - Victoria declares all 88 Assembly districts

VEC now records all 88 Assembly districts as completed declarations and declared/final, up from 86 completed and 82 named in the incoming 16 December snapshot. Croydon and Sydenham declarations are dated 16 December. Native summary and six specific district pages identify the remaining members: Jack Chakoma (Kororoit), Megan Read (Ripon), Simmone Cottom (Sunbury), Amanda Dow (Yan Yean), Toby Wooldridge (Croydon) and Nathalie Moussi (Sydenham), each printed Liberal. The summary prints 16 December 2026 17:00:19 without a timezone. Upper-house regions remain 0 of 8 declared at the same printed update. Counting continues; no current-office or oath transition is inferred.

[Official VEC summary](https://www.vec.vic.gov.au/results/2026-results/district-election-page) · [Scoped report](../../docs/releases/2026-12-16-vic-final-district-declarations.md) · [Prior complete snapshot](../../content/history/vic-results-before-final-districts-2026-12-16.json).

## Final Victorian results, 17 December 2026

The VEC reports [88 final districts](https://www.vec.vic.gov.au/results/2026-results/district-election-page) and [eight final regions](https://www.vec.vic.gov.au/results/2026-results/region-election-page) as of 17 December 2026, 15:46:26 (timezone not printed). The Assembly elected 63 Liberals, 11 Nationals, nine Greens, three Labor and two One Nation members. Council totals by elected member are 14 Liberals, two Nationals, nine Greens, six Labor and nine One Nation. This separates members elected on joint tickets. The [declaration schedule](https://www.vec.vic.gov.au/voting/2026-state-election/declaration-schedule) is complete. The Melton recount decision and individual district dates remain recorded.

Earlier ABC projections are in content/history/vic-2026-results-before-2026-12-17.json. Candidate, officeholder and boundary records retain their own dates. Cloud browser review remains outstanding.

## 18 December 2026 - Baird Ward nominated candidates in receipt order

Scoped 18 December 2026 Baird Ward nomination review: the official VEC nomination page lists KELLY, Pat followed by HOLLAND, Tony. The VEC explicitly lists candidates in the order they nominated, with the newest at the bottom, and will update the page as new nominations are processed. Nominations remain open until noon on 22 December. These are two currently published nominated candidates, not a final roster or ballot order. No party affiliation or individual nomination receipt date or time is printed, so none is assigned. No candidate contact details are republished. Existing nomination and postal-voting deadlines, the election date, prior resignation observations and their recorded checks remain. No election result or current-office transition is inferred.

[Scoped review](../../docs/releases/2026-12-18-baird-nominees-20261218.md).

## 22 December 2026 - Baird Ward nominations closed and final ballot order

Scoped 22 December 2026 Baird Ward ballot review: the fresh native VEC event and nominations pages explicitly confirm nominations are closed. The nominations page states that the three candidates are now listed in ballot paper order: HOLLAND, Tony; MASON, Rob; KELLY, Pat. This verifies the final three-name ballot roster and order, with no declared result or current-office transition. Kelly and Holland retain their original 18 December candidate observation dates and source IDs; their current ballot status and positions are verified in the separate 22 December candidate review. Rob Mason is observed in this current review without an inferred party, nomination receipt date or time. The earlier nomination receipt-order observations are archived. Original nomination and postal-voting instants, resignation evidence, other source checks and Victoria state-election records remain unchanged.

[Scoped review](../../docs/releases/2026-12-22-baird-ballot-20261222.md).

## 22 December 2026 - Melbourne councillor countback scheduled for 18 January

Scoped 22 December 2026 Melbourne City Council countback review: the VEC notice published today schedules a councillor countback for Monday 18 January 2027. It states the extraordinary councillor vacancy arose when Kevin Louey was appointed Deputy Lord Mayor on 8 December 2026. The countback will redistribute formal votes from the October 2024 council election among remaining eligible unsuccessful candidates. It is not a fresh public poll or an open nomination round. The published countback start is 10:30 am, with the online webinar available from 10 am and a viewing link to be shared that morning. No timezone is printed for these hours, so they remain literal with null timezone; only a date-only Australia/Melbourne calendar counter is introduced. No individual eligible-participant roster, successful candidate or declared result is verified. The current council leadership directory, Kevin Louey profile and 9 December appointment article corroborate that Louey is Deputy Lord Mayor and Roshena Campbell resigned from Council following her election to the Victorian Legislative Council. The Louey role is updated with the VEC-confirmed 8 December appointment date; Campbell is archived as a former representative with December 2026 month precision because no exact resignation day is published in these sources. All other retained representative checks remain dated 2 October.

[Scoped review](../../docs/releases/2026-12-22-melbourne-countback-20261222.md).

## 26 December 2026 - Bass Coast Shire Council, Bunurong Ward countback scheduled for 18 January

Scoped 26 December 2026 Bass Coast Shire Council, Bunurong Ward review: VEC confirms a councillor vacancy following Mat Morgan's resignation and schedules a countback on 18 January 2027 at 16:00, with the viewing webinar available from 15:30. The countback redistributes formal October 2024 council-election votes among remaining eligible unsuccessful candidates; it is not an open nomination round or a fresh public poll. The printed hours have no timezone and remain literal with no offset-bearing clock. No eligible-participant roster, replacement or declared result is verified. The VEC notice gives 17 December 2026 as the resignation day. VEC’s council profile still lists the departing person under Current councillors despite its explicit Current vacancies notice. The focused vacancy evidence is retained with this source conflict. Other representatives and historical contestants retain their original checks and records.

[Scoped review](../../docs/releases/2026-12-26-bass-coast-bunurong-countback-20261226.md).

## 26 December 2026 - Bass Coast Shire Council, Western Port Ward countback scheduled for 18 January

Scoped 26 December 2026 Bass Coast Shire Council, Western Port Ward review: VEC confirms a councillor vacancy following Rochelle Halstead's resignation and schedules a countback on 18 January 2027 at 12:30, with the viewing webinar available from 12:00. The countback redistributes formal October 2024 council-election votes among remaining eligible unsuccessful candidates; it is not an open nomination round or a fresh public poll. The printed hours have no timezone and remain literal with no offset-bearing clock. No eligible-participant roster, replacement or declared result is verified. The exact council resignation day is not verified; the parliamentary election referenced by VEC on 15 December is not substituted for it. VEC’s council profile still lists the departing person under Current councillors despite its explicit Current vacancies notice. The focused vacancy evidence is retained with this source conflict. Other representatives and historical contestants retain their original checks and records.

[Scoped review](../../docs/releases/2026-12-26-bass-coast-western-port-countback-20261226.md).

## 26 December 2026 - Macedon Ranges Shire Council, West Ward countback scheduled for 18 January

Scoped 26 December 2026 Macedon Ranges Shire Council, West Ward review: VEC confirms a councillor vacancy following Kate Kendall's resignation and schedules a countback on 18 January 2027 at 14:30, with the viewing webinar available from 14:00. The countback redistributes formal October 2024 council-election votes among remaining eligible unsuccessful candidates; it is not an open nomination round or a fresh public poll. The printed hours have no timezone and remain literal with no offset-bearing clock. No eligible-participant roster, replacement or declared result is verified. Council received formal notice of Kendall’s resignation on 16 December; a separate effective departure day is not verified. The parliamentary election referenced by VEC on 15 December is a different stage. VEC’s council profile still lists the departing person under Current councillors despite its explicit Current vacancies notice. The focused vacancy evidence is retained with this source conflict. Other representatives and historical contestants retain their original checks and records. The council notice-receipt detail retains its 23 December reader check; a fresh 26 December council request returned403 and was not retried.

[Scoped review](../../docs/releases/2026-12-26-macedon-ranges-west-countback-20261226.md).

## 26 December 2026 - Moorabool Shire Council countback scheduled for 18 January

Scoped 26 December 2026 Moorabool Shire Council review: VEC confirms a councillor vacancy following Jarrod James Bingham's resignation and schedules a countback on 18 January 2027 at 11:30, with the viewing webinar available from 11:00. The countback redistributes formal October 2024 council-election votes among remaining eligible unsuccessful candidates; it is not an open nomination round or a fresh public poll. The printed hours have no timezone and remain literal with no offset-bearing clock. No eligible-participant roster, replacement or declared result is verified. The exact council resignation day is not verified; the parliamentary election referenced by VEC on 15 December is not substituted for it. VEC’s council profile still lists the departing person under Current councillors despite its explicit Current vacancies notice. The focused vacancy evidence is retained with this source conflict. The event notice misprints 15 January 2026 in its vacancy-cause paragraph while the event body says 15 December; neither is assigned as a council resignation day. Other representatives and historical contestants retain their original checks and records.

[Scoped review](../../docs/releases/2026-12-26-moorabool-countback-20261226.md).

## 29 December 2026 - Knox City Council, Baird Ward postal voting deadline

Baird Ward voters must post or hand deliver their ballot by 6 pm Melbourne time on Friday 5 February 2027.

[Review](../../docs/releases/2026-12-29-vic-baird-postal-calendar.md) | [Official timetable](https://www.vec.vic.gov.au/voting/current-elections/knox-city-council-baird-ward-by-election).

## 31 December 2026 - Baird Ward ballot hand delivery

Baird Ward voters can hand deliver completed ballots to the election manager at the Alice Johnson Children and Family Centre in Fairpark Reserve, 1A Park Boulevard, Ferntree Gully.

[Review](../../docs/releases/2026-12-31-knox-baird-ballot-delivery.md).
