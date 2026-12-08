# P4A political funding workbench

Specialist branch of P4A the Purple Party for Australia. Built from `p4a-xyz-cinema` commit `4b1a5ac8`. The standalone static output is this `funding/` directory. The original P4A homepage and unrelated pages remain intact.

The first release includes sourced 2019, 2022 and 2025 public funding; selected federal annual returns; a searchable asset and expenditure research register; and a monthly office/business funding planner. Early public branch offices are an explicit user requirement. The editable 2028 planning month is not an asserted election date.

## Preview and checks

Open `index.html` directly, or serve this directory: `python -m http.server 8765 --bind 127.0.0.1`.

After editing `data.mjs`, `model.mjs` or `app.mjs`, run `node build.mjs`. Commit the generated `funding-app.js` with its sources. The page uses this classic script so browsers can load the figures and planner even from a `file://` URL. The election party dropdown groups branch recipients without combining their individual figures.

Run `node check-model.mjs`, `node --check app.mjs` and `node --check assets/site-nav.js`. Browser review must include office timing, business transfers, JSON round-trip, CSV export, filtering, shared Index, narrow screens and invalid inputs.

## Data and money

`data.mjs` contains the reviewed numerical sample, source register and explicit evidence gaps. `model.mjs` owns calculations. `app.mjs` manages the UI. Unknown research amounts stay `null`. Blank planning amounts are visibly incomplete and temporarily calculated as zero. No assumed business sales, political gifts or public reimbursement is preloaded.

P4A cash records business transfers once, after commercial costs, reserves and the selected transfer share. Bonds are locked cash, not operating costs. Business losses remain obligations of the business and are flagged separately. No bond recovery is assumed within the plan. The planner has flat monthly streams, with office setup in its opening month and the campaign surge in the final month. It is not a full inventory, payroll, tax or multi-entity accounting system. Quotes, monthly historical invoices, consolidated party figures and operating evidence still need collection.

## Design and navigation

`styles.css` and the two variable fonts are copied byte-for-byte from the source commit. `funding.css` only adds the specialist layout. `assets/site-nav.js` is the shared family navigation, with its single destination prefix changed to `https://p4a.xyz/`. Its themes, order, shortcuts, search and eight-state footer remain inherited. `assets/external-links.js` is inherited unchanged. Future shared style or nav updates should be copied deliberately and reviewed, not fetched invisibly at runtime.

## Hosting

Cloudflare Pages: build command empty, build output directory `funding`, production branch `codex/political-funding-2028`. This creates a separate funding site. Do not change the p4a.xyz custom domain or the main site's branch. No dependencies, API keys, backend or paid service is required. Use only the deployable files; exclude this README and check script from the upload if doing a manual direct upload.

## Rights

Preserve `LICENCE.md`, the Strange But True Public Source Licence, and third-party source rights. Review snapshot: 8 December 2026, Australia/Brisbane. Primary numerical sources include the AEC; annual-return amendments and rules may change after this snapshot.
