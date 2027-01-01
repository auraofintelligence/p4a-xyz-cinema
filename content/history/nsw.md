# New South Wales history

This markdown file powers the generated P4A history page for New South Wales. Edit the JSON block, then rerun `tools/build-state-sites.ps1`.

```json history-data
{
  "order": 1,
  "slug": "nsw",
  "stateName": "New South Wales",
  "shortName": "NSW",
  "stateType": "State",
  "researchRun": "2026-05-08",
  "researchTimezone": "Australia/Brisbane",
  "researchStatus": "Historical outline checked against NSW Parliament, Parliament of Australia and AIATSIS sources. Treat as a research snapshot for authorised agents to refresh.",
  "summary": "NSW is the oldest colonial parliament line in Australia: autocratic government, early Legislative Council, responsible government, Federation leadership and a modern lower house that can sit close to the majority line.",
  "differenceHint": "NSW is the long trunk of the colonial system. Many later state and territory stories branch from land once governed from Sydney.",
  "basicThesis": "The basic NSW story is the shift from colony to responsible government to Federation state, with Sydney as the institutional starting point for much of eastern Australia.",
  "advancedThesis": "The advanced NSW story is how executive power, bicameralism, the Legislative Council and a large lower house created one of the key templates for Australian parliamentary government.",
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
      "id": "contemporary",
      "label": "Contemporary politics"
    }
  ],
  "events": [
    {
      "id": "nsw-first-peoples",
      "sortYear": -60000,
      "dateLabel": "Before 1788",
      "period": "Deep time",
      "level": "basic",
      "themes": [
        "first-peoples"
      ],
      "title": "First Peoples govern Country",
      "summary": "The lands now called NSW were and remain Country for many Aboriginal nations with their own law, language, diplomacy and custodial responsibilities.",
      "advanced": "A history portal should treat colonisation as a disruption of existing governance, not the beginning of governance itself.",
      "difference": "NSW contains the Sydney invasion point, so the national colonial story starts here more visibly than in any other jurisdiction.",
      "sources": [
        {
          "label": "AIATSIS Map of Indigenous Australia",
          "url": "https://aiatsis.gov.au/explore/map-indigenous-australia"
        }
      ]
    },
    {
      "id": "nsw-1788-colony",
      "sortYear": 1788,
      "dateLabel": "1788",
      "period": "Colonial formation",
      "level": "basic",
      "themes": [
        "colonial-formation"
      ],
      "title": "British colonisation begins at Sydney Cove",
      "summary": "The colony of New South Wales began under British military and gubernatorial authority.",
      "advanced": "Early NSW government was executive and military in character. Representative checks arrived later and unevenly.",
      "difference": "Because NSW once covered large parts of eastern Australia, its early institutions became the parent layer for later colonies.",
      "sources": [
        {
          "label": "NSW Parliament - History of the Legislative Assembly",
          "url": "https://www.parliament.nsw.gov.au/la/roleandhistory/Pages/The-history-of-the-Legislative-Assembly.aspx"
        }
      ]
    },
    {
      "id": "nsw-1823-council",
      "sortYear": 1823,
      "dateLabel": "1823 to 1824",
      "period": "Colonial formation",
      "level": "advanced",
      "themes": [
        "parliament",
        "colonial-formation"
      ],
      "title": "Legislative Council is authorised and first sits",
      "summary": "British legislation in 1823 allowed a Legislative Council, which first met in 1824.",
      "advanced": "The early Council was appointed and weak by modern standards, but it marks the first legislative body in Australia.",
      "difference": "NSW can claim the oldest continuous parliamentary line in the country, even though early representation was narrow.",
      "sources": [
        {
          "label": "NSW Parliament - History of the Legislative Assembly",
          "url": "https://www.parliament.nsw.gov.au/la/roleandhistory/Pages/The-history-of-the-Legislative-Assembly.aspx"
        },
        {
          "label": "NSW Parliament - Legislative Council history",
          "url": "https://www.parliament.nsw.gov.au/lc/roleandhistory/pages/role-and-history-of-the-council.aspx"
        }
      ]
    },
    {
      "id": "nsw-1856-responsible",
      "sortYear": 1856,
      "dateLabel": "22 May 1856",
      "period": "Responsible government",
      "level": "basic",
      "themes": [
        "parliament"
      ],
      "title": "Responsible government opens a bicameral Parliament",
      "summary": "NSW opened a bicameral Parliament with a Legislative Assembly and Legislative Council under responsible government.",
      "advanced": "The executive became connected to parliamentary confidence, but franchise, property and plural voting limits still shaped who could participate.",
      "difference": "This is one of the core Westminster templates later Australians inherited and modified.",
      "sources": [
        {
          "label": "NSW Parliament - 1856 to 1889 responsible government",
          "url": "https://www.parliament.nsw.gov.au/about/Pages/1856-to-1889-Responsible-Government-and-Colonial-.aspx"
        }
      ]
    },
    {
      "id": "nsw-1901-federation",
      "sortYear": 1901,
      "dateLabel": "1 January 1901",
      "period": "Federation",
      "level": "basic",
      "themes": [
        "federation"
      ],
      "title": "NSW becomes a state in the Commonwealth",
      "summary": "At Federation, NSW moved from colony to state while sharing sovereignty with the new Commonwealth Parliament.",
      "advanced": "Federation narrowed some state responsibilities while preserving state constitutions, parliaments and domestic law-making power.",
      "difference": "NSW matters nationally because the largest colony had to be inside the bargain for Federation to work.",
      "sources": [
        {
          "label": "Parliament of Australia democracy chronology",
          "url": "https://www.aph.gov.au/About_Parliament/Parliamentary_departments/Parliamentary_Library/pubs/rp/rp1920/ChronologyAustralianDemocracy"
        },
        {
          "label": "NSW Parliament - History of the Legislative Assembly",
          "url": "https://www.parliament.nsw.gov.au/la/roleandhistory/Pages/The-history-of-the-Legislative-Assembly.aspx"
        }
      ]
    },
    {
      "id": "nsw-council-reform",
      "sortYear": 1978,
      "dateLabel": "Late twentieth century",
      "period": "Modern reform",
      "level": "advanced",
      "themes": [
        "parliament",
        "electoral-system",
        "reform"
      ],
      "title": "Legislative Council reform modernises the upper house",
      "summary": "Late twentieth-century reforms changed the NSW upper house towards direct election and proportional representation.",
      "advanced": "This made the Council a more party-proportional negotiation chamber rather than a chamber dominated by appointment or older elite structures.",
      "difference": "For P4A simulation, NSW shows how upper houses can become bargaining spaces rather than simple government mirrors.",
      "sources": [
        {
          "label": "NSW Parliament - Legislative Council history",
          "url": "https://www.parliament.nsw.gov.au/lc/roleandhistory/pages/role-and-history-of-the-council.aspx"
        }
      ]
    },
    {
      "id": "nsw-fixed-terms",
      "sortYear": 1995,
      "dateLabel": "1995",
      "period": "Modern reform",
      "level": "advanced",
      "themes": [
        "electoral-system",
        "reform"
      ],
      "title": "Fixed four-year terms enter the system",
      "summary": "NSW moved towards fixed four-year parliamentary terms, making election timing more predictable.",
      "advanced": "Predictable cycles are useful for civic preparation because campaigns, data refreshes and public deliberation can be scheduled around known dates.",
      "difference": "NSW is one of the cleanest large-state countdowns for the portal because the next election date is scheduled well ahead.",
      "sources": [
        {
          "label": "NSW Parliament - History of the Legislative Assembly",
          "url": "https://www.parliament.nsw.gov.au/la/roleandhistory/Pages/The-history-of-the-Legislative-Assembly.aspx"
        }
      ]
    },
    {
      "id": "nsw-modern-crossbench",
      "sortYear": 2023,
      "dateLabel": "2023",
      "period": "Contemporary politics",
      "level": "basic",
      "themes": [
        "contemporary",
        "parliament"
      ],
      "title": "A close lower house puts crossbench trust in view",
      "summary": "The 2023 Parliament shows why named independents and crossbench relationships matter in plain language.",
      "advanced": "A chamber one seat short of majority turns public trust, confidence and supply, and named local MPs into practical governance details.",
      "difference": "NSW is a good simulator case for explaining minority government without making it sound exotic or broken.",
      "sources": [
        {
          "label": "NSW Parliament party representation",
          "url": "https://www.parliament.nsw.gov.au/members/pages/party-representation.aspx"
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
      "label": "NSW Parliament - History of the Legislative Assembly",
      "url": "https://www.parliament.nsw.gov.au/la/roleandhistory/Pages/The-history-of-the-Legislative-Assembly.aspx"
    },
    {
      "label": "NSW Parliament - Legislative Council history",
      "url": "https://www.parliament.nsw.gov.au/lc/roleandhistory/pages/role-and-history-of-the-council.aspx"
    },
    {
      "label": "NSW Parliament - 1856 to 1889 responsible government",
      "url": "https://www.parliament.nsw.gov.au/about/Pages/1856-to-1889-Responsible-Government-and-Colonial-.aspx"
    },
    {
      "label": "Parliament of Australia democracy chronology",
      "url": "https://www.aph.gov.au/About_Parliament/Parliamentary_departments/Parliamentary_Library/pubs/rp/rp1920/ChronologyAustralianDemocracy"
    },
    {
      "label": "NSW Parliament party representation",
      "url": "https://www.parliament.nsw.gov.au/members/pages/party-representation.aspx"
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

Scruby/Pittwater corrects old named independent list; Govind elected15Oct to Council casual vacancy, resolving41/42roster gap. This is not a public by-election. Cobar28Nov; CoffsHarbour/HuntersHillSouth12Dec polls added; named roster removals remain follow-up after denied resignation reads.

This is a later current-civic research note; the historical-outline research date above is unchanged. See [the refresh report](../../docs/releases/2026-10-23-state-research-refresh.md) and retained prior overview snapshots.

## Scoped current-civic review, 29–30 October 2026

The 29 October review recorded Cobar's closed nominations without inferring an outcome. The subsequent [NSWEC notice dated 29 October](https://elections.nsw.gov.au/bulletins/2026-cobar-council-by-election-election-notice-3), reviewed on 30 October, declares Barry Knight elected unopposed: no voting is required and the former 28 November timetable is superseded. [Cobar's 24 September minutes](https://www.cobar.nsw.gov.au/wp-content/uploads/2026/09/24-September-2026-Ordinary-Meeting-Minutes.pdf), resolution 142.09.2026, separately establish Harley Toomey's resignation effective 9 September. The other retained councillor records keep their earlier checks; Knight's declaration is distinguished from an updated council directory.

[Coffs Harbour's notice](https://www.coffsharbour.nsw.gov.au/Your-Council/Newsroom/Media-Releases/Recognition-for-Cr-Paul-Amos-following-resignation) supports Paul Amos's resignation effective 14 October. [Hunters Hill's official news index](https://www.huntershill.nsw.gov.au/Council/News-and-Media/News) records Marc Lane's immediate resignation on 15 October; the linked detail page was inaccessible. Both replacement polls remain scheduled for 12 December, with nominations closing 11 November at noon Sydney time (AEDT). No accepted ballot, winner or candidacy is inferred.

The historical-outline JSON and its research date are unchanged. Exact pre-29 October overview data is retained in [the baseline snapshot](state-research-before-2026-10-29.json); the intermediate NSW overview is retained in [the pre-30 October snapshot](state-research-before-2026-10-30.json). Event and roster history remains under `content/places/history/`. See [the 30 October release record](../../docs/releases/2026-10-30-election-notices.md) for checks, source-access limits and delivery status.

## 13 November 2026 · Kempsey Shire Council by-election

Kempsey Shire Council reported Noel Selby’s resignation effective 4 November and confirmed a one-seat by-election for Saturday 16 January 2027. Council’s current directory lists eight officeholders, including Deputy Mayor Arthur Bain. The countdown uses the Sydney calendar date. Nomination deadlines and voting hours await an official timetable.

[Scoped review](../../docs/releases/2026-11-13-nsw-kempsey-election-review.md) · [Source observations](../../content/places/sources/2026-11-13-nsw-kempsey-election-review.json) · [Prior records](../../content/places/history/kempsey-before-2026-11-13.json)

## 13 November 2026 · City of Coffs Harbour Council by-election

City of Coffs Harbour Council by-election: Nominations closed at noon AEDT on 11 November. NSWEC published 5 candidates in the 12 November ballot draw order. Voting remains scheduled for 12 December, 8 am to 6 pm AEDT. Postal vote receipt closes 29 December at 6 pm AEDT.

[Scoped review](../../docs/releases/2026-11-13-nsw-coffs-election-review.md) · [Source observations](../../content/places/sources/2026-11-13-nsw-coffs-election-review.json) · [Prior records](../../content/places/history/coffs-before-2026-11-13.json)

## 13 November 2026 · Hunter’s Hill Council South Ward by-election

Hunter’s Hill Council South Ward by-election: Nominations closed at noon AEDT on 11 November. NSWEC published 4 candidates in the 12 November ballot draw order. Voting remains scheduled for 12 December, 8 am to 6 pm AEDT. Postal vote receipt closes 29 December at 6 pm AEDT.

[Scoped review](../../docs/releases/2026-11-13-nsw-hunters-hill-election-review.md) · [Source observations](../../content/places/sources/2026-11-13-nsw-hunters-hill-election-review.json) · [Prior records](../../content/places/history/hunters-hill-before-2026-11-13.json)

## 16 November 2026 · Walcha Council by-election date endorsement

Adam Iuston resigned effective 23 October 2026. Walcha Council’s 28 October draft minutes record a unanimous decision endorsing the NSW Electoral Commission’s preferred by-election date of Saturday 16 January 2027. An issued electoral timetable, nomination dates and polling hours remain unverified.

[Scoped review](../../docs/releases/2026-11-16-walcha-date-endorsement.md) · [Prior records](../../content/places/history/walcha-date-endorsement-before-2026-11-16.json)

## 28 November 2026 - Kempsey Shire Council detailed timetable

NSWEC now publishes the detailed January by-election timetable. This supersedes the earlier scoped statement that detailed nomination and polling times were awaiting verification. The historical-outline JSON, its research date, rosters, historical contests and prior source records remain unchanged. [Scoped review](../../docs/releases/2026-11-28-kempsey-timetable.md) · [Source observations](../../content/places/sources/kempsey-timetable-review-2026-11-28.json) · [Prior event](../../content/places/history/kempsey-timetable-before-2026-11-28.json).

## 28 November 2026 - Walcha Council detailed timetable

NSWEC now publishes the detailed January by-election timetable. This supersedes the earlier scoped statement that detailed nomination and polling times were awaiting verification. The historical-outline JSON, its research date, rosters, historical contests and prior source records remain unchanged. [Scoped review](../../docs/releases/2026-11-28-walcha-timetable.md) · [Source observations](../../content/places/sources/walcha-timetable-review-2026-11-28.json) · [Prior event](../../content/places/history/walcha-timetable-before-2026-11-28.json).

## 28 November 2026 - Tenterfield Shire Council (A Ward) detailed timetable

NSWEC now publishes the detailed January by-election timetable. This supersedes the earlier scoped statement that detailed nomination and polling times were awaiting verification. The historical-outline JSON, its research date, rosters, historical contests and prior source records remain unchanged. [Scoped review](../../docs/releases/2026-11-28-tenterfield-timetable.md) · [Source observations](../../content/places/sources/tenterfield-timetable-review-2026-11-28.json) · [Prior event](../../content/places/history/tenterfield-timetable-before-2026-11-28.json).

## 1 December 2026 - Walcha voting timetable update

NSWEC's current timetable lists early voting from 11 January 2027 at 8:30 am and Nowendoc mobile voting on 9 January from 10 am to 2 pm. This supersedes the earlier 9 January early-voting opening in the 28 November review. The new session times retain null timezone. The other 28 timetable rows, historic-outline JSON, broad research dates, rosters and earlier source records remain unchanged.

[Scoped review](../../docs/releases/2026-12-01-walcha-voting-timetable.md) · [Source observations](../places/sources/walcha-voting-review-2026-12-01.json) · [Exact prior place and state](../places/history/walcha-voting-before-2026-12-01.json).

## 2 December 2026 - City of Coffs Harbour Council by-election early-voting venues

Early-voting venues checked 2 December 2026: NSWEC's 2 December reminder lists Coffs Harbour Indoor Sports Stadium: 74A Bray Street, Coffs Harbour NSW 2450; Coffs Harbour Showground - Exhibition Halls: 123 Pacific Highway, Coffs Harbour NSW 2450; Toormina Community Centre: 171 Toormina Road, Toormina NSW 2452; Woolgoolga Uniting Church: 5 Trafalgar Street, Woolgoolga NSW 2456. Early voting is listed for Saturday 5 December and Monday 7 to Friday 11 December 2026. The reminder prints no session hours or timezone; venue hours and timezone are not printed by this reminder. The existing 12 December polling clock and separately sourced timetable remain unchanged.

The event and ballot-source checks remain 13 November. [Scoped review](../../docs/releases/2026-12-02-coffs-early-voting-venues.md) · [Source observations](../places/sources/coffs-early-voting-venues-2026-12-02.json) · [Exact prior place](../places/history/coffs-early-voting-venues-before-2026-12-02.json).

## 2 December 2026 - Hunter's Hill Council South Ward by-election early-voting venue

Early-voting venues checked 2 December 2026: NSWEC's 2 December reminder lists Hunter's Hill Town Hall: 22 Alexandra Street, Hunters Hill NSW 2110. Early voting is listed for Saturday 5 December and Monday 7 to Friday 11 December 2026. The reminder prints no session hours or timezone; venue hours and timezone are not printed by this reminder. The existing 12 December polling clock and separately sourced timetable remain unchanged.

The event and ballot-source checks remain 13 November. [Scoped review](../../docs/releases/2026-12-02-hunters-hill-early-voting-venue.md) · [Source observations](../places/sources/hunters-hill-early-voting-venue-2026-12-02.json) · [Exact prior place](../places/history/hunters-hill-early-voting-venue-before-2026-12-02.json).

## 7 December 2026 - Kempsey Shire Council nomination lodgement details

Kempsey Shire Council nominations are now open and close at noon on 16 December 2026. New official instructions identify the council venue, physical office window and $125 deposit paid in person before close. The listed Returning Officer office is not open and accepts no nominations. General nomination-opening time and all existing election instants remain unchanged; source timezone is not printed.

[Official source](https://elections.nsw.gov.au/bulletins/2027-kempsey-shire-council-by-election-election-notice-2) · [Scoped review](../../docs/releases/2026-12-07-kempsey-nomination-lodgement.md) · [Prior records](../../content/places/history/kempsey-nomination-lodgement-before-2026-12-07.json).

## 7 December 2026 - Moree Plains councillor vacancy

Moree Plains Shire Council’s 25 November 2026 notice confirms Peter Mailler resigned effective immediately. Only his serving-roster entry is removed and retained as a former representative with the dated notice basis. Council says a by-election will be held within three months; the poll date and timetable remain unconfirmed. The other eight source checks, two existing election events and 2024 contestants are preserved. The NSW summary appends the same sourced vacancy and unknown-date process.

[Official source](https://www.mpsc.nsw.gov.au/media-releases/2373-resignation-of-councillor-peter-mailler) · [Scoped review](../../docs/releases/2026-12-07-moree-vacancy.md) · [Prior records](../../content/places/history/moree-vacancy-before-2026-12-07.json).

## 7 December 2026 - Walcha Council nomination lodgement details

Walcha Council nominations are now open and close at noon on 16 December 2026. New official instructions identify the council venue, physical office window and $125 deposit paid in person before close. The listed Returning Officer office is not open and accepts no nominations. General nomination-opening time and all existing election instants remain unchanged; source timezone is not printed.

[Official source](https://elections.nsw.gov.au/bulletins/2027-walcha-council-by-election-election-notice-2) · [Scoped review](../../docs/releases/2026-12-07-walcha-nomination-lodgement.md) · [Prior records](../../content/places/history/walcha-nomination-lodgement-before-2026-12-07.json).

## 7 December 2026 - Tenterfield Shire Council nomination lodgement details

Tenterfield Shire Council nominations are now open and close at noon on 16 December 2026. New official instructions identify the council venue, physical office window and $125 deposit paid in person before close. The listed Returning Officer office is not open and accepts no nominations. General nomination-opening time and all existing election instants remain unchanged; source timezone is not printed. Notice 2 lists 9 am to 4:30 pm, while the event page gives 9:30 am for first-day council acceptance; both values remain source-labelled and the single reconciled opening time stays null.

[Official source](https://elections.nsw.gov.au/bulletins/tenterfield-shire-council-by-election-election-notice-2) · [Scoped review](../../docs/releases/2026-12-07-tenterfield-nomination-lodgement.md) · [Prior records](../../content/places/history/tenterfield-nomination-lodgement-before-2026-12-07.json).

## 13 December 2026 · Council by-election counts

Coffs Harbour and Hunters Hill South Ward. Voting closed at 6 pm AEDT on 12 December. NSW Electoral Commission results are preliminary while checks continue. Postal votes must arrive by 6 pm AEDT on Tuesday 29 December 2026. [Review and sources](../../docs/releases/2026-12-13-redland-counting.md).

## 13 December 2026 - Coffs Harbour progressive first-preference snapshot

Scoped 13 December 2026 Coffs Harbour first-preference snapshot: the official report prints an update of 12 December 2026 at 9:44:26 PM, with no timezone label. It records 37246 formal votes, 2519 informal and 39765 total ballot papers. The displayed venue status Final for Saturday means an election-night reporting pause, not a final result or elected candidate. The official counting guide says no counting on Sunday; further counting from 14 December, preference distribution on 30 December and declaration on 31 December are published plans subject to change. The existing voting-closed/preliminary-count status, original candidate identities and nomination checks, postal-receipt deadline and current representation are retained.

[Official source](https://results.elections.nsw.gov.au/LB2615/Coffs_Harbour/Councillor/FirstPreferencesReport.html) · [Scoped review](../../docs/releases/2026-12-13-coffs-harbour-first-preference-snapshot.md) · [Prior records](../../content/places/history/coffs-harbour-first-preference-snapshot-before-2026-12-13.json).

## 13 December 2026 - Hunters Hill South Ward progressive first-preference snapshot

Scoped 13 December 2026 Hunters Hill South Ward first-preference snapshot: the official report prints an update of 12 December 2026 at 9:44:26 PM, with no timezone label. It records 3422 formal votes, 56 informal and 3478 total ballot papers. The displayed venue status Final for Saturday means an election-night reporting pause, not a final result or elected candidate. The official counting guide says no counting on Sunday; further counting from 14 December, preference distribution on 30 December and declaration on 31 December are published plans subject to change. The existing voting-closed/preliminary-count status, original candidate identities and nomination checks, postal-receipt deadline and current representation are retained.

[Official source](https://results.elections.nsw.gov.au/LB2615/Hunters_Hill/Hunters_Hill_South/Councillor/FirstPreferencesReport.html) · [Scoped review](../../docs/releases/2026-12-13-hunters-hill-first-preference-snapshot.md) · [Prior records](../../content/places/history/hunters-hill-first-preference-snapshot-before-2026-12-13.json).

## 14 December 2026 - Coffs Harbour updated progressive first preferences

Scoped 14 December 2026 Coffs Harbour first-preference snapshot: the official report prints an update of 14/12/2026 5:12:42 PM, with no timezone label. It records 43074 formal votes, 2884 informal and 45958 total ballot papers. Its displayed venue status is Continuing, meaning initial or check-count figures can change. These remain progressive first preferences, with no elected result declared. The existing provisional counting guide, voting-closed/preliminary-count status, original candidate identities and nomination checks, postal-receipt deadline and current representation are retained.

[Official source](https://results.elections.nsw.gov.au/LB2615/Coffs_Harbour/Councillor/FirstPreferencesReport.html) · [Scoped review](../../docs/releases/2026-12-14-coffs-harbour-first-preferences-20261214.md) · [Prior records](../../content/places/history/coffs-harbour-first-preferences-20261214-before-2026-12-14.json).

## 14 December 2026 - Hunters Hill South Ward updated progressive first preferences

Scoped 14 December 2026 Hunters Hill South Ward first-preference snapshot: the official report prints an update of 14/12/2026 3:36:24 PM, with no timezone label. It records 3443 formal votes, 53 informal and 3496 total ballot papers. Its displayed venue status is Continuing, meaning initial or check-count figures can change. These remain progressive first preferences, with no elected result declared. The existing provisional counting guide, voting-closed/preliminary-count status, original candidate identities and nomination checks, postal-receipt deadline and current representation are retained.

[Official source](https://results.elections.nsw.gov.au/LB2615/Hunters_Hill/Hunters_Hill_South/Councillor/FirstPreferencesReport.html) · [Scoped review](../../docs/releases/2026-12-14-hunters-hill-first-preferences-20261214.md) · [Prior records](../../content/places/history/hunters-hill-first-preferences-20261214-before-2026-12-14.json).

## 15 December 2026 - Tenterfield A Ward nominated candidate published

Scoped 15 December 2026 Tenterfield A Ward nomination review: the official event page lists PETERSON Andrew as an Independent nominated candidate, displayed in receipt order. The page prints an update of 14 December 2026 at 9:00 AM, with no timezone; this does not establish the nomination receipt date or time. Nominations remain open until noon on 16 December. No final ballot order, uncontested outcome or current-office transition is inferred. Existing timetable, lodgement observations, historical contests and original checks are retained.

[Official source](https://elections.nsw.gov.au/elections/local-government-elections/tenterfield-shire-council-a-ward-by-election) · [Scoped review](../../docs/releases/2026-12-15-tenterfield-nominee-20261215.md) · [Prior records](../../content/places/history/tenterfield-nominee-20261215-before-2026-12-15.json).

## 15 December 2026 - Coffs Harbour updated progressive first preferences

Scoped 15 December 2026 Coffs Harbour first-preference snapshot: the official report prints an update of 15/12/2026 4:34:02 PM, with no timezone label. It records 43051 formal votes, 2869 informal and 45920 total ballot papers. Its displayed venue status is Continuing, so check-count figures can change, including decreasing. These remain progressive first preferences, with no elected result declared. The existing provisional counting guide, original candidate identities and nomination checks, voting-closed status, postal-receipt deadline and current representation are retained.

[Official source](https://results.elections.nsw.gov.au/LB2615/Coffs_Harbour/Councillor/FirstPreferencesReport.html) · [Scoped review](../../docs/releases/2026-12-15-coffs-harbour-first-preferences-20261215.md) · [Prior records](../../content/places/history/coffs-harbour-first-preferences-20261215-before-2026-12-15.json).

## 15 December 2026 - Hunters Hill South Ward updated progressive first preferences

Scoped 15 December 2026 Hunters Hill South Ward first-preference snapshot: the official report prints an update of 15/12/2026 11:45:32 AM, with no timezone label. It records 3443 formal votes, 53 informal and 3496 total ballot papers. Its displayed venue status is Continuing, so check-count figures can change, including decreasing. These remain progressive first preferences, with no elected result declared. The existing provisional counting guide, original candidate identities and nomination checks, voting-closed status, postal-receipt deadline and current representation are retained.

[Official source](https://results.elections.nsw.gov.au/LB2615/Hunters_Hill/Hunters_Hill_South/Councillor/FirstPreferencesReport.html) · [Scoped review](../../docs/releases/2026-12-15-hunters-hill-first-preferences-20261215.md) · [Prior records](../../content/places/history/hunters-hill-first-preferences-20261215-before-2026-12-15.json).

## 16 December 2026 - Coffs Harbour updated progressive first preferences

Scoped 16 December 2026 Coffs Harbour first-preference snapshot: the native NSWEC report prints 16/12/2026 4:30:24 PM without a timezone. It records 43099 formal votes, 2872 informal and 45971 total ballot papers. The displayed venue count status remains Continuing. Figures remain progressive first preferences; no elected result or current-office transition is established. Earlier ballot identities, nomination checks, voting status, postal deadline and provisional counting program retain their dates.

[Scoped review](../../docs/releases/2026-12-16-coffs-harbour-first-preferences-20261216.md).

## 16 December 2026 - Kempsey nominated candidates published

Scoped 16 December 2026 Kempsey nomination review: the native NSWEC event page lists 6 nominated candidates in receipt order. Its printed last update is 16 December 2026 at 3:18 PM, without a timezone; this does not establish individual nomination receipt dates or times. Final candidate lists will be published in ballot draw order after the 17 December 10 am draw, according to the fresh NSWEC notice. The advertised noon 16 December nomination deadline is retained; no separate closure, final ballot order, uncontested outcome or current-office transition is inferred. The notice misprints the electoral-material cutoff year as 2026, while the exact event timetable gives 8 January 2027; the existing 2027 deadline is retained. Other timetable facts and historical records keep their own checks.

[Scoped review](../../docs/releases/2026-12-16-kempsey-nominees-20261216.md).

## 16 December 2026 - Walcha nominated candidates published

Scoped 16 December 2026 Walcha nomination review: the native NSWEC event page lists 3 nominated candidates in receipt order. Its printed last update is 16 December 2026 at 3:25 PM, without a timezone; this does not establish individual nomination receipt dates or times. Final candidate lists will be published in ballot draw order after the 17 December 10 am draw, according to the fresh NSWEC notice. The advertised noon 16 December nomination deadline is retained; no separate closure, final ballot order, uncontested outcome or current-office transition is inferred. The notice misprints the electoral-material cutoff year as 2026, while the exact event timetable gives 8 January 2027; the existing 2027 deadline is retained. Other timetable facts and historical records keep their own checks.

[Scoped review](../../docs/releases/2026-12-16-walcha-nominees-20261216.md).

## 18 December 2026 - Kempsey final ballot order and contested election

Scoped 18 December 2026 Kempsey ballot review: NSWEC now publishes all six nominated candidates in ballot paper draw order: Sydenham, Wilson, Martin, Henshaw, Jones and Irwin. Its event page was last updated 18 December 2026 at 12:02 PM; contested-election notice 3 was last updated that day at 8:39 AM. Neither update prints a timezone. The notice confirms a contested election for one Councillor on 16 January 2027. This verifies the ballot roster and order, with no declared winner or current-office transition. Henshaw has no printed ballot affiliation; none is inferred. Prior nomination observations and timetable checks retain their recorded dates, and the earlier receipt-order record is archived separately.

[Scoped review](../../docs/releases/2026-12-18-kempsey-ballot-order-20261218.md).

## 18 December 2026 - Walcha final ballot order and contested election

Scoped 18 December 2026 Walcha ballot review: NSWEC now publishes the three nominated candidates in ballot paper draw order: Young, Hayton and Barden. Its event page was last updated 18 December 2026 at 12:02 PM; contested-election notice 3 was last updated that day at 8:54 AM. Neither update prints a timezone. The notice confirms a contested election for one Councillor on 16 January 2027. This verifies the ballot roster and order, with no declared winner or current-office transition. Young and Hayton have no printed ballot affiliation; none is inferred. Prior nomination observations and timetable checks retain their recorded dates, and the earlier receipt-order record is archived separately.

[Scoped review](../../docs/releases/2026-12-18-walcha-ballot-order-20261218.md).

## 18 December 2026 - Tenterfield A Ward unopposed declaration

Scoped 18 December 2026 Tenterfield A Ward result review: NSWEC expressly confirms that, following the close of nominations, Andrew Peterson was the sole nominated candidate and was declared elected by the Returning Officer on and from Thursday 17 December 2026. The election was uncontested, so no 16 January 2027 poll is required and no polling countdown is retained. Declaration date 17 December is recorded separately from the null polling date. The source page was last updated 17 December 2026 at 4:45 PM, without a printed timezone. The previous advertised polling timetable, nomination lodgement instructions and receipt-order candidate observation are preserved in the archived prior record. This is a declared unopposed election result; current council office-holding and any oath or first attendance have not been reviewed.

[Scoped review](../../docs/releases/2026-12-18-tenterfield-unopposed-declaration-20261218.md).

## 19 December 2026 - Moree Plains by-election date confirmed for 13 February 2027

Scoped 19 December 2026 Moree Plains by-election date review: NSWEC’s official 2027 local-government expenditure-caps table expressly gives 13 February 2027 as the date of the Moree Plains election, corroborated by the official Moree Plains employment EOI welcome page (event LB2702). The table prints a capped expenditure period of 21 December 2026 to 13 February 2027 and was last updated 18 December 2026 at 1:11 PM without a timezone. This supports a date-only by-election countdown to the start of 13 February in Australia/Sydney; polling hours and the detailed nomination and voting timetable remain unverified. The earlier vacancy notice and former representative remain dated history; the other eight serving entries retain their previous checks. No nominee, final candidate roster, result or current-office transition is inferred.

[Scoped review](../../docs/releases/2026-12-19-moree-election-date-20261219.md).

## 19 December 2026 - Coffs Harbour progressive first-preference count

Scoped 19 December 2026 Coffs Harbour first-preference snapshot: the native NSWEC report prints 18/12/2026 10:30:22 AM without a timezone. It records 44,770 formal votes, 2,909 informal and 47,679 total ballot papers. The displayed venue count status remains Continuing. Figures remain progressive first preferences; no elected result or current-office transition is established. The prior 2026-12-16 snapshot is retained in resultsHistory. Earlier ballot identities, nomination checks, voting status, postal deadline and provisional counting program retain their dates.

[Scoped review](../../docs/releases/2026-12-19-coffs-harbour-first-preferences-20261219.md).

## 19 December 2026 - Hunters Hill South Ward progressive first-preference count

Scoped 19 December 2026 Hunters Hill South Ward first-preference snapshot: the native NSWEC report prints 18/12/2026 8:48:32 AM without a timezone. It records 3,608 formal votes, 55 informal and 3,663 total ballot papers. The displayed venue count status remains Continuing. Figures remain progressive first preferences; no elected result or current-office transition is established. The prior 2026-12-15 snapshot is retained in resultsHistory. Earlier ballot identities, nomination checks, voting status, postal deadline and provisional counting program retain their dates.

[Scoped review](../../docs/releases/2026-12-19-hunters-hill-first-preferences-20261219.md).

## 22 December 2026 - Moree Plains detailed by-election timetable

Scoped 22 December 2026 Moree Plains timetable review: NSWEC now publishes the detailed timetable for the one-councillor by-election on 13 February 2027. Nominations run 4 January to noon 13 January; residential rolls, non-residential roll applications and braille applications close 4 January at 6 pm. Postal vote applications open 29 December and close 8 February at 5 pm; postal pack distribution is scheduled to begin 18 January. Early voting is scheduled from 6 February to 12 February at 6 pm; election-day hours are 8 am to 6 pm on 13 February, and postal receipt closes 26 February at 6 pm. Count completion on 1 March and declaration on 2 March are scheduled milestones, not completed events. Candidate information webinars are advertised for 11 January and 25 January at 12:30 pm. The event, enrolment notice and candidate page print no timezone for these hours. Literal hours are recorded with null timezone and no new offset-bearing countdown; the existing date-only 13 February Australia/Sydney clock remains. The original 19 December date/caps/EOI evidence, earlier vacancy history and representative checks retain their dates. No accepted nominee, final ballot, result or office transition is established.

[Scoped review](../../docs/releases/2026-12-22-moree-timetable-20261222.md).

## 22 December 2026 - Kempsey Shire Council future count timetable

Scoped 22 December 2026 Kempsey Shire Council count-guide review: the results website is scheduled for 16 January 2027 from 6 pm, with initial indicative results expected progressively from approximately 6:30 pm. The guide schedules a check count from 18 January to 1 February and a distribution of preferences at 9 am on 1 February. No counting is scheduled on the Sunday following election day. Postal receipt remains 29 January at 6 pm and the scheduled declaration remains 2 February; declaration depends on completed counting and any approved recount. Published hours have no printed timezone and remain literal, without new offset-bearing countdowns. These are future schedules, not completed counts, results or an office transition. Candidate, polling-date, nomination, prior voting and historical checks retain their original evidence. The count page browser title names Kiama while its visible event heading and substantive count text name Kempsey; the reviewed scope follows the visible Kempsey content.

[Scoped review](../../docs/releases/2026-12-22-kempsey-count-timetable-20261222.md).

## 22 December 2026 - Walcha Council future count timetable

Scoped 22 December 2026 Walcha Council count-guide review: the results website is scheduled for 16 January 2027 from 6 pm, with initial indicative results expected progressively from approximately 6:30 pm. The guide schedules a check count from 18 January to 1 February and a distribution of preferences at 9 am on 1 February. No counting is scheduled on the Sunday following election day. Postal receipt remains 29 January at 6 pm and the scheduled declaration remains 2 February; declaration depends on completed counting and any approved recount. Published hours have no printed timezone and remain literal, without new offset-bearing countdowns. These are future schedules, not completed counts, results or an office transition. Candidate, polling-date, nomination, prior voting and historical checks retain their original evidence. The Walcha count guide repeats Kempsey pre-poll and South West Rocks pre-poll venue names. Those pre-poll venue entries are unverified and excluded from this record.

[Scoped review](../../docs/releases/2026-12-22-walcha-count-timetable-20261222.md).

## 26 December 2026 - City of Coffs Harbour Council conditional final postal count timetable

Scoped 26 December 2026 City of Coffs Harbour Council count-guide review: the guide, last updated 24 December at 11:55 am, splits postal scrutiny on 29 December into 9 am to 4 pm for progressive count 5 and 4 pm to 6 pm for progressive count 6. Count 6 will occur after 6 pm only if postal votes are received and accepted in scrutiny between 4 pm and 6 pm. Postal receipt at 6 pm on 29 December, preference distribution at 9 am on 30 December and the 31 December declaration remain scheduled milestones. Published hours have no timezone and receive no new offset clock. The result URL currently returns a holiday service-availability page, not results; no fresh count, final result or office transition is verified. The older progressive count, candidate checks, polling/postal deadlines and historical records retain their original dates.

[Scoped review](../../docs/releases/2026-12-26-nsw-coffs-count-timetable-20261226.md).

## 26 December 2026 - Hunter's Hill Council South Ward conditional final postal count timetable

Scoped 26 December 2026 Hunter's Hill Council South Ward count-guide review: the guide, last updated 24 December at 11:55 am, splits postal scrutiny on 29 December into 9 am to 4 pm for progressive count 5 and 4 pm to 6 pm for progressive count 6. Count 6 will occur after 6 pm only if postal votes are received and accepted in scrutiny between 4 pm and 6 pm. Postal receipt at 6 pm on 29 December, preference distribution at 9 am on 30 December and the 31 December declaration remain scheduled milestones. Published hours have no timezone and receive no new offset clock. The result URL currently returns a holiday service-availability page, not results; no fresh count, final result or office transition is verified. The older progressive count, candidate checks, polling/postal deadlines and historical records retain their original dates.

[Scoped review](../../docs/releases/2026-12-26-nsw-hunters-hill-count-timetable-20261226.md).

## 26 December 2026 - Bathurst leadership roles corrected from retained 23 December evidence

Implemented 26 December 2026 from retained official Bathurst evidence last verified on 23 December: Ben Fry is Mayor, Sophie Wright is Deputy Mayor and Robert Taylor is Councillor. The official 16 September 2026 minutes, resolution ORD2026-237, record the selection of Fry and Wright that day. Taylor's councillor term start is not established here. A 26 December native roster refresh returned HTTP403; these roles and source checks retain 23 December and are not claimed as freshly verified. The three earlier role objects are archived. All other representatives, their original checks and historical election records remain unchanged; no new poll, nomination, councillor vacancy or start day is inferred.

[Review](../../docs/releases/2026-12-26-bathurst-retained23-leadership-20261226.md).

## 28 December 2026 - Moree Plains candidate briefings

Moree Plains Shire Council will explain the role of a councillor on 5 January 2027 from 6 pm to 7 pm, 7 January from 1 pm to 2 pm and 11 January from 6 pm to 7 pm. Anyone considering nomination can attend at Council Chambers, Level 1, 30 Heber St, Moree, without registering. For Microsoft Teams access, the council asks people to register their interest by email through its 23 December notice.

[Review](../../docs/releases/2026-12-28-moree-plains-candidate-briefings.md).

## 29 December 2026 - Coffs Harbour provisional first preferences

On 29 December 2026, the NSW Electoral Commission reported 47,943 ballot papers for Coffs Harbour, including 45,026 formal votes and 2,917 informal votes. First preferences are provisional. No winner has been declared.

[Review](../../docs/releases/2026-12-29-coffs-harbour-first-preferences.md).

## 29 December 2026 - Hunters Hill South Ward provisional first preferences

On 29 December 2026, the NSW Electoral Commission reported 3,689 ballot papers for Hunters Hill South Ward, including 3,634 formal votes and 55 informal votes. First preferences are provisional. No winner has been declared.

[Review](../../docs/releases/2026-12-29-hunters-hill-first-preferences.md).

## 29 December 2026 - Walcha Council early voting venues

Early voting at Walcha Council Chambers, 2 Hamilton Street, runs from 9 am to 4:30 pm daily from Monday 11 to Friday 15 January 2027.

[Review](../../docs/releases/2026-12-29-walcha-early-voting-venues.md).

## 29 December 2026 - Kempsey Shire Council early voting venues

Early voting in Kempsey starts at 8:30 am on Saturday 9 January 2027 and each weekday from 11 to 15 January. Both venues are closed on Sunday 10 January.

[Review](../../docs/releases/2026-12-29-kempsey-early-voting-venues.md).

## 30 December 2026 - Coffs Harbour completed first preference count

On 30 December the NSW Electoral Commission completed the first preference count for Coffs Harbour. Of 47,943 ballot papers, 45,025 were formal and 2,918 informal. No final distribution or declaration was verified.

[Review](../../docs/releases/2026-12-30-coffs-harbour-first-preferences.md).

## 30 December 2026 - Hunters Hill South Ward final preference distribution

The NSW Electoral Commission’s final distribution on 30 December lists Nick Yap as elected in Hunters Hill South Ward with 1,767 votes to Stephanie Timp’s 1,655. A further 212 votes were exhausted. The written declaration and start in office remain unverified.

[Review](../../docs/releases/2026-12-30-hunters-hill-first-preferences.md).

## 30 December 2026 - Moree Plains nomination office and deposit

Moree Plains nominations must be lodged in person at Moree Showground, 25 McElhone Street, from Monday 4 January until noon on Wednesday 13 January 2027.

[Review](../../docs/releases/2026-12-30-moree-plains-nomination-lodgement.md).

## 31 December 2026 - Coffs Harbour preference distribution

The NSW Electoral Commission’s final distribution for Coffs Harbour lists Sam Johnston as elected with 18,272 votes to Sarah Rose’s 16,255. A further 10,498 votes were exhausted. The formal declaration was unverified at the 31 December check.

[Review](../../docs/releases/2026-12-31-coffs-harbour-distribution.md).

## 31 December 2026 - Hunters Hill South Ward declaration

The returning officer declared Nick Yap elected to Hunters Hill South Ward at 11:04 am on 31 December 2026. The final count was 1,767 votes for Yap and 1,655 for Stephanie Timp, with 212 exhausted votes.

[Review](../../docs/releases/2026-12-31-hunters-hill-declaration.md).

## 31 December 2026 - Kempsey Shire Council election day polling places

Kempsey has 15 polling places open from 8 am to 6 pm on Saturday 16 January 2027.

[Review](../../docs/releases/2026-12-31-kempsey-polling-places.md).

## 31 December 2026 - Walcha Council election day polling places

Walcha has two polling places open from 8 am to 6 pm on Saturday 16 January 2027.

[Review](../../docs/releases/2026-12-31-walcha-polling-places.md).

## 31 December 2026 - Hunter's Hill Council deputy mayor

The council lists Tatyana Virgara as Deputy Mayor and Julia Prieston as a councillor. Both represent South Ward.

[Review](../../docs/releases/2026-12-31-hunters-hill-deputy-mayor.md).

## 1 January 2027 - Coffs Harbour declaration

The returning officer declared Sam Johnston elected to the City of Coffs Harbour Council at 6:42 pm on 31 December 2026. The final count was 18,272 votes for Johnston and 16,255 for Sarah Rose, with 10,498 exhausted votes.

[Review](../../docs/releases/2027-01-01-coffs-harbour-declaration.md).
