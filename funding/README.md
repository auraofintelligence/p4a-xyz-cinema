# P4A funding
A short public story, worked local-office and volunteer examples and a simple sales-to-profit calculation.

## Pages
- index.html: the story, from a Twinkle gripe to a public presence
- offices.html: CBD, mainland suburban, regional and rural service-town examples
- sales.html: monthly sales × net profit margin, with the selected office carried across
- money.html: include/exclude comparisons, Palmer-backed parties, Climate 200, selected independent campaigns and public funding
- people.html: reported volunteer headcounts and editable hours estimates
- sources.html: sources and assumptions

## Data
data.mjs preserves entity names, reporting periods and source types. Party-wide comparison figures from Grattan are rounded and attributed. They are separate from the sampled federal-entity returns. Climate 200 is a significant third party, not a party or the sum of all independent campaigns. Donations, payments and public reimbursements are not added together.

The 2021–22 Climate 200 figures use the AEC review’s amended totals. 2024–25 Climate 200 and Australian Federation Party figures from Political Tracker are labelled secondary AEC-derived reports. Missing data is not zero.

Office examples contain advertised-rent snapshots for Cleveland and Toowoomba; other amounts are worked allowances. Sydney CBD and rural shared-space rents are assumptions. Office selection is based on access across an electorate, not the founder’s home. No Minjerribah office is proposed.

## Calculation
simpleFunding in model.mjs calculates setup plus bond, recurring costs and a campaign allowance over the selected months. Bonds are cash tied up, not an operating expense. Sales × margin estimates profit available to P4A. The remaining amount is a funding gap across the period, not a month-by-month solvency forecast. Setup money is needed before later profits arrive. The margin input incorporates business costs and any profit kept by the business.

## Build and verify
Run node build.mjs after editing data.mjs, model.mjs or app.mjs.
Run node check-model.mjs, node --check funding-app.js and python check-pages.py.
The generated classic script supports direct local-file loading as well as hosting. Browser-control policy prevents automated file:// review; live HTTP pages are browser-tested.

## Design and hosting
styles.css and fonts remain copied from p4a-xyz-cinema commit 4b1a5ac8. funding.css adds this site’s layout. The shared P4A navigation retains its themes, shortcuts and eight-state footer; only the family URL prefix is adapted.
Cloudflare Pages project: p4a-funding; branch: codex/political-funding-2028; build output: funding; no build command or dependencies needed.
The main p4a.xyz site is unchanged. Earlier browser plans under the old storage key are not erased. New simple examples save under p4a-simple-funding-v1.

Preserve LICENCE.md and third-party source rights. Research snapshot: 8 December 2026, Australia/Brisbane.


## Affordable pathways
The starter defaults to donated room use plus a volunteer team. Premises and staffing are independent choices. Alternatives include portable sessions, hired rooms, member-led activity, willing retirees, paid part-time or single-person roles, paid student internships, approved course placements, paid after-school work and school work experience. Paid examples use the July 2026 adult national wage benchmark, 12% super and a separately labelled 5% employer-cost buffer. Actual award coverage and classification are not inferred. Short programmes are costed only for their stated weeks; supervision is included. Average monthly figures spread the programme cost over the chosen horizon. Learning, voluntary and paid hours remain separate. New selections save under p4a-simple-funding-v2; older browser plans are retained under their existing keys.

## Mobile offices
mobile.html compares borrowed minivan/RV, hired van/truck and a purchased used minibus. All are also available in the office and sales planners. Public days (2/4/8 each month) scale hire and travel at an assumed 100 km per day; fixed costs remain. Vehicle purchase, signage, kit and bonds are upfront cash. No resale, refund or donated vehicle value is deducted. Vehicle running costs are separate from the chosen team: no extra paid driver is assumed. Days pass into sales, saved plans and exports. Only the van hire rate is supplier-anchored; other vehicle prices are explicitly worked allowances. Source snapshots are dated 8 December 2026.

## Shared equipment
Reuse owned/borrowed kit by default. New rally kit and modular LED presets are worked direct-import cash allowances, not retail prices or supplier quotes. Only the equipment pool is divided among 1-4 collaborating teams. Vehicles, premises and staffing remain individual budgets. Mobile portable-kit amounts are replaced by the selected pooled kit, while bus conversion and premises fit-out are retained. Saved plans, exports and the sales handoff preserve the equipment selection and allocation. Existing starter-field-kit, gear-store, demo-store and Strange But True market pages are linked rather than duplicated. Publication QA rejects em dashes in HTML, scripts and Markdown.

## Combined plans
Checkboxes and quantities replace mutually exclusive place/vehicle and equipment dropdowns. Each selected vehicle uses the chosen public days; all selected units incur their own purchase, hire, running and bond costs. One selected staffing arrangement covers the plan. Common admin, volunteer support, advertising and campaign allowances use the highest selected example once, rather than being multiplied. Equipment lines are independent, not overlapping bundles. Only equipment is divided by collaborating teams. v3 saves preserve selection arrays; old links and v2 plans map to equivalent lines. Empty plans show a prompt and clear previous totals.

## Separate planners
Offices shows premises only; Mobile offices shows vehicles only; Rally and event gear owns equipment selection. Sales displays the combined plan without duplicating the place/vehicle builder. Valid edits save automatically to the shared v3 browser plan, preserving the other pages' selections. Each premises/vehicle page previews its own component; Sales counts the shared people and overheads once and adds equipment. An equipment-only plan can be funded without an office or vehicle.

## Combined people, visible benchmarks and income mixes
v4 plans preserve multiple people roles and headcounts. Volunteers are explicit per-person choices; paid roles never silently add volunteers. Student learning and supervisor hours remain separate and finite. Original staffing allowances cannot be combined with itemised paid roles. Legacy staffing links and v2/v3 saves map to explicit people choices; old storage is retained. Premises, vehicle and gear benchmarks now appear above their calculators, and pay benchmarks appear above people choices. Sales uses independent income sources and margins, plus direct net contributions. Three illustrative mixes support quick starts. v4 saves carry choices across premises, vehicles, gear and sales.
