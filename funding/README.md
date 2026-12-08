# P4A funding

Public funding tools at https://p4a.xyz/funding/. This is part of the main P4A site.

Pages: index.html (overview), political-money.html, offices.html, mobile-offices.html,
event-gear.html, sales.html, people.html and sources.html. Each uses ../styles.css,
../assets/site-nav.js and the shared favicon and fonts; funding.css only adds local layouts.

Edit data.mjs, model.mjs and app.mjs, then run `node funding/build.mjs` from the repository root.
Validate with `node funding/check-model.mjs` and `python funding/check-pages.py`.
Calculation assumptions and financial evidence stay in data.mjs with their original source dates.
Income sources have individual margins; gifts and agreed contributions are entered directly.
People, places, mobile offices and shared equipment are separate combinable choices.
Plans are saved locally under p4a-simple-funding-v4 and can be downloaded.
Legal engine and household bill tools remain outside this calculator.

Integrated 8 December 2026. Preserve the repository licence and third-party source rights.
