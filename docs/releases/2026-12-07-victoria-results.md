# Victoria results presentation — 7 December 2026

Event `vic-2026-general`, poll held 28 November 2026, Australia/Melbourne. Retains the existing 2022 district/region boundaries and all geometry. This update changes the homepage from pre-election promotion to a dated results panel and carries the outcome into the election page, Victoria portal, States summary and atlas archive labels.

## Sources and distinctions

- [ABC projected seats](https://www.abc.net.au/news/elections/vic/2026/results): 7 December, 8:32 pm AEDT; Coalition 69, Greens 8, Labor 3, One Nation 1, Others 0, seven in doubt; 89.5% counted. The 81 projected seats plus seven unresolved seats total 88. This is a dated snapshot, not a live feed or official declarations.
- [VEC districts](https://www.vec.vic.gov.au/results/2026-results/district-election-page): 7 December 20:45:15, timezone not printed; 88 counting, zero declared/final.
- [VEC regions](https://www.vec.vic.gov.au/results/2026-results/region-election-page): 7 December 20:30:15, timezone not printed; eight counting, zero declared/final. No final party seat totals are inferred for the 40-seat Council.
- [Gazette S 728](https://www.gazette.vic.gov.au/gazette/Gazettes2026/GG2026S728.pdf) records the Premier appointment on 30 November; [Parliament's Jess Wilson profile](https://www.parliament.vic.gov.au/members/jess-wilson) confirms her current role. These support changing the government summary independently of electoral declarations.
- [Parliament election page](https://www.parliament.vic.gov.au/election) says member records are updated progressively. Existing October state-member records, chamber seating and party colours remain historical; no complete new roster or individual result is inferred.

## Maintenance

`content/elections/vic-2026-results.json` is the canonical snapshot. `tools/vic_results.py` renders shared accessible static totals. `tools/build-vic-results.py` refreshes the home and portal panels; the state builder calls it. The election and map builders maintain their results and archive sections. Candidate and prior government/composition records retain their original dates and history. Unrelated jurisdictions, source observations, country layers, geometry and council records are unchanged.

Refresh the snapshot when new counts or declarations are verified; record that source time separately from the page implementation date. Run the scoped builds, results checks, existing Victoria and discovery validators before publication. Full new-member acquisition and final Council composition are outside the verified evidence in this release.

## Validation and delivery

Implementation prepared in an isolated checkout based on published main `6a18e20d`. Completed checks: results reconciliation and local links/fragments on 103 affected pages; Victoria map, numerical and council validators; navigation, discovery, favicon and maintenance checks; script syntax; date provenance and state-clock parity; national validation scope/date regressions; national geometry/delivery and election clocks. The national structural audit passed 1,001,232 assertions, 2,113 generated pages, 176,256 local links and all 49 geometry layers. The publication contract run passed all 2,080 national contracts; the legacy Redlands contract required a separate retry using the installed Python environment with Brisbane timezone data. The failed attempt was an environment issue, not a failed election record. The retry outcome is recorded below.

The update adds an archive notice and results link to all 96 individual state-electorate pages and the state directory. About and Index descriptions now describe results. An existing broken About link was corrected to the site directory's actual `official-links-out` anchor. The scoped state build's unrelated national card reordering was excluded from the reviewed output; the general builder's existing add/remove-event behavior is retained.

All retained geometry, original parliamentary roster records, other jurisdictions' canonical records and source observation dates remain unchanged. The 97 changed contract outputs reflect the affected route-date declarations and shared structural binding. No prior browser evidence was relabelled as a fresh review.

Publication: prepared for the authorized update to p4a.xyz; the commit and served-file receipts are recorded in this chat after publication. Cloud browser acceptance is separate from publication under the repository's 9 November workflow; no local/personal browser review is claimed.

Legacy contract retry: PASS, including the election snapshot and all 20 reference routes, using the timezone-equipped Python environment. Cloud browser review remains outstanding; no compatible cloud browser tool is available in this session.
