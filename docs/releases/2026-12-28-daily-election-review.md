# P4A election review, 28 December 2026

## Changes verified on the live site

- Onslow Ward is vacant. The Returning Officer must receive postal votes by 6 pm AWST on Thursday 18 March 2027. The elected councillor’s term ends on 16 October 2027. [Live page](https://p4a.xyz/states/wa/local-electoral-areas/wa-ward-wad0d95097ef279/index.html#elections) · [Deployment](https://github.com/auraofintelligence/p4a-xyz-cinema/actions/runs/52249139044)
- Moree Plains Shire Council will explain the role of a councillor on 5 January 2027 from 6 pm to 7 pm, 7 January from 1 pm to 2 pm and 11 January from 6 pm to 7 pm. Anyone considering nomination can attend at Council Chambers, Level 1, 30 Heber St, Moree, without registering. For Microsoft Teams access, the council asks people to register their interest by email through its 23 December notice. [Live page](https://p4a.xyz/states/nsw/councils/moree-plains/index.html#elections) · [Deployment](https://github.com/auraofintelligence/p4a-xyz-cinema/actions/runs/52253321329)
- Enrolment for South Australian council elections closes at 5 pm on Monday 4 January 2027 for both the state and council rolls. ECSA will mail ballot packs from 11 to 17 March 2027. [Live page](https://p4a.xyz/states/sa/index.html) · [Deployment](https://github.com/auraofintelligence/p4a-xyz-cinema/actions/runs/52256690124)

## Coverage and limits

This check covered nine electoral commissions and selected parliamentary and council notices. It used direct responses and official pages available through a public reader. It did not cover every vacancy or every candidate.

- [Commonwealth](https://www.aec.gov.au/) The AEC election hub, by-election history and release list showed no additional poll. Direct requests to the parliamentary membership pages returned HTTP 403.
- [NSW](https://elections.nsw.gov.au/elections/local-government-elections/moree-plains-shire-council-by-election) Kempsey has six candidates for 16 January 2027. Moree Plains has three council briefings. The NSW Electoral Commission gives 4 January as the opening date for nominations. Coffs Harbour and Hunter’s Hill retain a 6 pm postal receipt deadline on 29 December 2026. The council notice uses different wording for nominations. Both result links went to holiday maintenance, so no fresh count was verified. The Moree council notice was available through the public reader.
- [VIC](https://www.vec.vic.gov.au/voting/current-elections) VEC retains the five 18 January countbacks, Baird Ward ballot and previously reported state results. The countback timetables do not establish the winners.
- [QLD](https://www.redlandscoasttoday.com.au/2026/12/new-mayor-declared-for-redlands-coast/) ECQ results, its declaration statement and the council announcement confirm Julie Talty as Redland Mayor-elect on 24 December. Division 6 will have a separate by-election. Some ECQ and council pages returned HTTP 403. The official statement was readable through the public reader. No swearing-in or Division 6 polling and nomination dates were verified.
- [WA](https://www.ashburton.wa.gov.au/council/your-council/2027-extraordinary-election-onslow-ward/election-information.aspx) Ashburton lists eight elected members and one Onslow Ward vacancy. Postal votes must arrive by 6 pm AWST on 18 March 2027. The offset follows the Standard Time Act 2005. Gingin will leave its seat vacant until 16 October 2027. Bridgetown-Greenbushes and Coorow retain 18 March polls. The Onslow receipt time applies only to Onslow. No further election dates were verified.
- [SA](https://www.ecsa.sa.gov.au/lg-news/lg-08072026) The state and council rolls close at 5 pm on 4 January 2027. ECSA plans to mail ballot packs from 11 to 17 March. The separate key dates portal returned HTTP 403 on direct access. ECSA published the timetable.
- [TAS](https://www.tec.tas.gov.au/local-government/vacancies.html) The Tasmanian Electoral Commission lists no current local government vacancies. The Derwent Valley roster returned HTTP 403 on direct access.
- [ACT](https://www.parliament.act.gov.au/members/current) All 25 Assembly seats remain filled. The November change of affiliation in Ginninderra did not create a vacancy. The October party breakdown needs separate review. Elections ACT has yet to publish dates for the proposed redistribution and objections.
- [NT](https://ntec.nt.gov.au/about-us/media-and-publications/public-notices) Palmerston lists seven members following the November resignation. No by-election timetable was verified. The NTEC declaration for Milngin stands. Assembly names match the recorded roster. Direct NTEC requests returned HTTP 403. The official declaration was readable through the public reader. The Victoria Daly directory failed to load directly. The Milngin councillor’s start in office remains unverified.

## Verification

Each source release passed 39 prepublication checks, repeat generation and the three GitHub workflows. Every changed file matched its published Git commit byte for byte. Site-wide punctuation checks found 4,250 existing diagnostics and no new ones across the three releases. Cloud browser review remains outstanding.

[Source checks](../../content/places/sources/election-review-2026-12-28.json) · [Publication log](../../content/history/site-publications.json)
