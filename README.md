# Design preview — Top Notch Mobile Detailing

Two looks for Brandon to pick from. NOT the real site. Local only, not pushed.
Preview: double-click `Preview Site.command` (http://127.0.0.1:8793).

- `index.html` — the chooser. `a.html` = Look A (calm, full photo fading into matte grey,
  Unbounded + Figtree). `b.html` = Look B (sporty, cut-out car on grey, slanted shapes,
  Kanit + Albert Sans). Each page = hero + services slider.
- `shared.js` — the service card list (order, names, one-liners, photos) and the slider arrows.
  Both looks read it, so change a service once here.

## Photos
- **Hero car is a STAND-IN**: matte grey Mercedes-AMG GT R from Wikimedia Commons
  (photo by Mr.choppers, CC BY-SA 3.0). `img/hero-photo.jpg` = full photo (Look A),
  `img/hero-car.webp` = background removed (Look B). Kennedy will pick/buy the real one.
- Service cards use Brandon's own 4 photos (Ferrari, Range Rover, Beechcraft) cropped.
  The two "coming soon" cards use crops of the stand-in car.
- **No photo yet: Interior Detail, Boat Detailing** (shown as "Photo coming" slots).
  Kennedy is pulling more from Brandon's Facebook.

## Deliberately left out
- No prices on the cards: Brandon's form gave two prices for interior and ceramic.

## Round 2 (2026-12-09, after Kennedy's first review)
- Look A: new stand-in photo `img/hero-a.jpg` (matte black Mercedes C63 Black Series on a grey street). No tint at the top, only the bottom fades into the page grey. No logo in the menu.
- Look B: no cut-out car any more. The whole photo `img/hero-b.jpg` (matte black Lexus LFA) sits in a slanted panel on the right. "TOP NOTCH" outline runs across the ground in front of the car. Three bars removed everywhere except the big set at the bottom of the services section.
- Stand-in photo credits (Wikimedia Commons, reference only, to be replaced with a bought photo):
  - hero-a.jpg: "Black series Matte black" by Ben from London, CC BY-SA 2.0
  - hero-b.jpg: "Lexus LFA Matte Black 01" by robpoetsch, CC BY 2.0
- `hero-photo.jpg` and `hero-car.webp` are the round 1 photos, no longer used.

## Round 3 (2026-12-09)
- Look A: the hero is now exactly one screen tall, bottom fade and facts row included. New stand-in photo `img/hero-a2.jpg`: "Wrapped Porsche 918 Spyder" by Axion23, CC BY 2.0 (Wikimedia Commons, reference only). The color is turned down and the photo darkened so the white menu reads on the sky. `hero-a.jpg` is no longer used.
- Both looks: page grey made darker (A `#202124`, B `#2a2b2e` over `#19191b`).

## Round 4 (2026-12-10)
- New page `a1.html` = Look A.1: the same as Look A, only the hero photo changes to one that could pass as a finished job (`img/hero-b.jpg`, the matte black Lexus in a parking lot, also used in Look B). The switch pill and the chooser page now list A, A.1 and B.
- Free photo libraries had nothing better that looks like a real job. Brandon's own Ferrari photo is a real job but is a tall phone photo, so it does not fit this wide hero.
- Later on 2026-12-10: Look A.1 now uses Kennedy's own pick, `img/hero-a1.jpg` (copied from `assets/photos/new ideas/hero a.1.png`, a wide version of Brandon's black Ferrari job photo). `hero-b.jpg` is back to Look B only.
- Look A.1 also got the hazy, low-color photo treatment from Look A, and a solid matte grey menu bar above the photo (the house behind the car is too busy for a see-through menu). Look A keeps its see-through menu.

## Round 5 (2026-12-10) — Look A.1 only
- Kennedy's own photos are now in every real service card (files `img/svc-*2.jpg`, `svc-interior.jpg`, `svc-boat.jpg`; originals in `assets/photos/new ideas/`). PPF and Window Tint still use stock crops.
- Thin top bar, solid header that fades into the photo, text name on the left, selected link in red, "Every photo is our own work" note in the hero.
- Pricing section under services: slanted light and dark bands behind one floating card; tabs switch between the five packages (list, "starting at" price, photo, Get a Quote). Prices follow Brandon's question 8 list; Ceramic ($699 vs $549) and Interior ($199 vs $200) carry a red asterisk and a preview note. Boats and aircraft are call for pricing and are not in the tabs.
- `fb-cover.html` renders the Facebook cover saved in `assets/social/`.

## 2026-12-10 (after the review call)
- Look A and Look B deleted on Kennedy's word (Brandon picked Look A.1). `a1.html` is the only look; `index.html` forwards to it; the look switcher pill is gone. Old hero images for A and B are still in `img/`, unused.
- Fix: the page stopped scrolling when the cursor was over the service cards. On mouse and trackpad devices the card row no longer scrolls by itself (arrows and sideways swipes move it); phones still swipe it natively.

## 2026-12-11 — full home page (`a1.html`)
Sections in order: hero, services slider (Window Tint first, no numbers, PPF the only "coming soon"), Why Top Notch, window tint feature, pricing card (7 tabs: tint and boats/aircraft say "Call for pricing"), recent work grid, Google reviews, service area, questions, quote form, footer with the CustomLeadz credit line. Phone menu button added.
- Plates and tail numbers blurred in `img/svc-ceramic2 / exterior2 / wax2 / aircraft2 / boat` (originals untouched in `assets/photos/new ideas/`).
- Reviews: 3 real ones copied word for word from his Google listing (5.0, 14 reviews, checked 2026-12-11).
- Still stand-ins / to confirm: no tint photo (striped "photo coming" slots), no shop address, form is not connected, privacy link goes nowhere, nav links are on-page anchors, "Why Top Notch" copy is ours for Brandon to approve, "motorcycles" comes from a review (Harley).

## 2026-12-12: services page + first service page
- Styles moved out of `a1.html` into `site.css`; the top bar, menu and footer are now built by `renderChrome()` in `shared.js` so all pages share them. `initPage()` runs the phone menu, reveals and the form stub.
- `services.html`: every service card in a 3 by 3 grid (2 across on phones), no slider. Menu "Services" goes here.
- Menu: Services has a dropdown listing every service (hover on desktop, a + button inside the phone menu).
- `full-detail.html`: the FIRST service page design, for Kennedy to critique before the others are built. Only Full Detail has a page; other cards and dropdown links point at the home pricing card / services page for now (`href` in `SERVICES`).
- `pricing.html`: the home page pricing card on its own page; menu "Pricing" goes here. The card code (`PACKAGES`, `initPricing()`) now lives in `shared.js` and is used by both pages. `pricing#ceramic` (tint, full, interior, exterior, wax, boats-aircraft) opens on that tab; service cards without their own page link to their tab.
- Logo (Three Bars, picked 2026-12-12) is on the site: `img/logo.svg` is a see-through, cropped copy of `logo-ideas/final/top-notch-logo-on-dark.svg` (menu + footer, set in `renderChrome()`); `img/favicon.svg` is the three bars icon. Facebook cover re-rendered with the logo and "Tint and mobile detailing".
- The menu button and the pricing card button are now the phone number (Kennedy: the phone is the main call to action).
- `reviews.html`: 11 Google reviews, small cards four across (`REVIEWS` in `shared.js`, copied from Kennedy's screenshots in `assets/photos/reviews/`; Layne Friesen's left off on his word). Menu "Reviews" goes here.
- Home page service area redone: town list beside a small map drawn in the page (town positions approximate). Desktop services dropdown is three centered columns; menu links turn red on hover.
- Copy rule from Kennedy: do not explain that tint is "not mobile" / "not in your driveway".
- `our-work.html` (photo grid from `WORK` in `shared.js`, three across) and `service-area.html` (the home page area block via `renderArea()`); menu links go to them. Every menu item now has its own page.
- 2026-12-12 blur rule from Kennedy: blur ONLY the plate number / tail number, as small as possible; keep the state name and stickers showing. The five site photos (ceramic, exterior, wax, aircraft, boat) were re-made this way from the untouched originals in `assets/photos/facebook/site-*`. 52 more job photos from his Facebook are in that folder (not on the site yet, not blurred).
- Service page hero photo (2026-12-12): `.shot-wrap` holds the photo, the vertical line (`.vert`) and the "Every photo is our own work" line; both text lines end at the photo's bottom right corner. Every service page keeps this corner; set the photo shape per page with `style="--ar: W / H"` on `.shot` (Full Detail uses 4 / 4.15).
- Service page hero on laptop: the photo is sized by the text column (top level with the breadcrumb line, bottom line level with the buttons), so `--ar` on `.shot` only shapes the photo on phones (`--ar-phone`). Rule from Kennedy: the photo never sits higher than the "Services / ..." line.
- 2026-12-12: ALL service pages built from the Full Detail design: `window-tint`, `ceramic-coating`, `interior-detail`, `exterior-detail`, `wash-and-wax`, `aircraft-detailing`, `boat-detailing`, and a short `paint-protection-film` (coming soon). Made once by `tools/build-service-pages.py`; edit the HTML directly from here on. Every service card, dropdown link and footer link now goes to its own page. Work photos on these pages are web copies of the blurred Facebook photos (`img/work-*.jpg`). Written by Claude, for Brandon to approve: the "How it works" steps, the aircraft and boat page wording, and the tint page (no film, warranty, address or tint photo received yet). It is not known which service each "Recent jobs" photo was, so those sections do not name one.
- **LIVE PREVIEW 2026-12-12 at https://topnotchtint.vercel.app** (noindex; repo customleadz-sites/topnotchtint, the git repo is this folder, Vercel project `topnotchtint`, push to main deploys; `tools/`, this README, the Facebook cover page and the unused stand-in photos are not published). The home page is `a1.html`; `/` redirects to `/a1`.
- Phones (2026-12-12): the pricing section (home and pricing page) is a two-across grid of price boxes (`.plist` / `.ptile`, built in `initPricing`) that open each service page; the tabs and the long card show on laptops only. Other phone-only tweaks: one-line eyebrow in the home hero, red "Chico, CA", bolder home headline.
- Our Work page: 38 photos since 2026-12-12 (the first 8 plus 30 from Facebook, list in WORK in shared.js). Left off until Brandon confirms they are his jobs: fb-051 Corvette, fb-052 red Kia, fb-055 BMW, fb-056 black Tesla, fb-041 black SUV.
- Header (2026-12-12): both bars sit in `#chrome-top`, which is sticky; it slides away on scroll down and comes back on scroll up (scroll handler in `initPage`). `privacy.html` added (Kennedy's standard policy text with Brandon's details) and the footer link points to it. Link check: every link on all pages resolves.
- Sharing image (2026-12-12): `img/share.jpg` (1200 x 630, rendered from `share-image.html`, same design as the Facebook cover) with og/twitter tags on every page. The tags point at `https://topnotchtint.vercel.app/img/share.jpg`; change that address when the real domain goes live.
- 2026-12-14 (Brandon's review, local only until Kennedy says push): photos taken off on Brandon's and Kennedy's word: red ski boat, blue Ford Super Duty, John Deere tractor, RAM interior, black Tahoe (files stay in `img/`, nothing links to them). The semi photo is now `img/work-semi2.jpg` (the sharper copy Kennedy added, `assets/photos/facebook/PHOTO-2026-12-12-23-36-58.jpg`) and sits in the tractor's old spot; `work-semi.jpg` is unused. Our Work has 33 photos. Wash and Wax page: GMC replaces the Tahoe. Boat page: section is now "Trailers and campers" with two wide photos. "Insured" now reads "Licensed and Insured" everywhere (top bar, footer, hero facts, Why Top Notch, share image and Facebook cover pages; `img/share.jpg` and the Facebook cover image are NOT re-rendered yet, waiting on the new phone number). Still open: Brandon's new phone number.
- 2026-12-14 home page: "Why Top Notch" is gone. In its place is a "Mobile detailing" section (`.detail` in `site.css`): the tint section mirrored: photo on the left; title, list and buttons on the right (on phones the photo comes first). Window tint now comes first, then mobile detailing; the slanted edge of the tint band is the break between them. Do not use the class `sub` for body text: it is the menu dropdown class and is hidden.
- **Phone number changed 2026-12-14 to (530) 520-0070 on every page** (old number was (530) 429-1225). `img/share.jpg` and `assets/social/facebook-cover.png` were re-rendered the same day with headless Chrome (new number, "Licensed and Insured"); `assets/social/facebook-description.txt` updated too. Brandon still has to upload the new cover to Facebook.
- **2026-12-15 SEO pass + call changes (LOCAL, not pushed until Kennedy approves).** This folder is now the real site, no longer a design preview.
  - Home page is `index.html` at `/` (was `a1.html`; `/a1` redirects to `/`).
  - Shop address 8076 Co Rd 43, Glenn, CA 95943 (footer, home tint section, tint page, service area, questions) and the Facebook link (footer).
  - Every page has its own title, description, canonical address and business details for Google (schema). They all point at https://topnotchtintanddetailing.com, so the domain must be live when this goes public. New: `sitemap.xml`, `robots.txt`, `404.html`.
  - Hidden-from-Google setting: only `*.vercel.app` addresses are hidden now (`vercel.json`). The real domain is open to Google as soon as it is connected.
  - **After any change to `shared.js` run `node tools/prerender.js`**: it writes the menu, footer, cards, prices, photos and reviews into the HTML between `<!--pre-->` marks. Do not hand-edit between those marks.
  - Photos are served as `.webp` (smaller copies of the `.jpg` files, which stay as originals). New photo: `cwebp -q 78 x.jpg -o x.webp`.
  - New text blocks (`.guide` / `.gcols`) and questions on the service, pricing and service area pages. Written by Claude, for Brandon to approve. Tint law text checked against California Vehicle Code 26708 on 2026-12-15.
  - Still open: Housecall Pro booking code, prices from his booking form, tint photos (empty striped boxes, text removed on purpose), quote forms still not connected, competitor check from the SEO launch audit, About page (not enough facts yet).
- 2026-12-15 tint page (Kennedy): the California law and "what window tint does" text sit side by side as compact bullet lists (`.twolists`) at the very bottom, under the quote form. Reason: no tint photos yet, so keep the scrolling through plain text short. Revisit when photos arrive.
- 2026-12-15 (Kennedy): ceramic coating is done AT THE SHOP, not mobile (changed on the home, ceramic, services, service area and pricing text). "4 years" instead of 3. The empty photo boxes stay, without the "Photo coming" words.
- 2026-12-15 matched to the Housecall Pro booking form (local, not pushed). The form is the truth for prices and what is included; full list in `../info/housecall-pro-booking.md`. Full $250 / $300 / $350, interior $185 any size, exterior $130 / $150 / $170. Carpet shampoo and heavy pet hair are paid extras, so the pages no longer promise them. Full and exterior finish with a ceramic sealant (was "wax"). New `rv-detailing.html` ($15 a foot, outside only); Mini, Signature and Maintenance are a block on `pricing.html` (`#more-packages`), no pages of their own. Ceramic coating is "Call for pricing" everywhere; it starts at $899 but Kennedy wants that number kept OFF the website (2026-12-15). Wash and wax $199 stays until Brandon adds it to the form, then match it. A price change has to cover `shared.js`, the service pages, their questions, the "other services" cards and the meta descriptions.
- 2026-12-15 booking connected (local, not pushed). Wording is "Request an Appointment" everywhere (Kennedy), not "Get a Quote". The old quote forms are gone. Any link with `data-book` opens the Housecall Pro window over the page (`initPage()` in `shared.js` loads their script after the page); if the script is blocked the link opens his booking page. New buttons need both `data-book` and the booking page address as `href`. The token in the code is public by design. Window cannot open on one chosen service that we know of. Checked on computer and phone sizes; no test booking submitted yet.
- 2026-12-15 (Kennedy): `aircraft-detailing.html` has Call and Text buttons only, no "Request an Appointment", because aircraft is not on the booking form. Wash and wax is not on the form either but keeps its booking buttons. The shared footer link stays on every page.
- **LIVE 2026-12-15 at https://topnotchtintanddetailing.com** (open to Google; www and http forward to it; the vercel.app preview stays hidden). DNS at Brandon's GoDaddy: A @ 216.150.1.1 and 216.150.16.1, CNAME www a07902776925d83d.vercel-dns-016.com. Every push to main now changes the public site. **Google Analytics (2026-12-15):** property "Top Notch Tint & Detailing" in the Custom Leadz account, ID G-1MT94DD6M9, loaded by `analytics.js` on every page (real domain only). Counts `click_call`, `click_text`, `click_book` (form opened, not a finished booking) and `click_email`. **`/thank-you`** (2026-12-15, noindex, not in the sitemap) is where Housecall Pro should send people after the booking form; it counts `generate_lead` once per visit = a finished request. Kennedy enters the link in Housecall Pro. A new page needs the `analytics.js` line in its head. **Search Console:** URL-prefix property https://topnotchtintanddetailing.com/, verified by the `google-site-verification` tag in `index.html` (do not remove it).
- **2026-12-15:** every button that opens the booking form has a small second line, "(you pay after the job is completed)". The words live once in `site.css` (`.btn[data-book]::after`).
- **Browser tab icon (2026-12-15):** the three bars on dark grey: `favicon.ico`, `img/favicon.svg`, `apple-touch-icon.png` (iPhone home screen). A new page needs all three icon lines in its head.
- **System X (2026-12-16):** Brandon told Kennedy he is a System X certified installer (ceramic coating brand made by Element 119, Plainville, CT; systemx.com). Shown on the ceramic page (top label, facts row, `#system-x` section, question), home page (facts row, question), ceramic service card and footer. NOT on the site on purpose: warranty lengths (they differ by product, need an accredited installer and yearly inspections) and the System X logo, until Brandon says which coatings he installs and sends the logo.

## 2026-12-19: first real tint photo
- Brandon sent a photo of a white Tesla Model 3 he tinted (original in `assets/photos/tint /`). `img/svc-tint2.webp` (full) is on the tint page hero, the home page tint section and the pricing card tint tab; `img/svc-tint2-card.webp` (cropped toward the windows) is the Window Tint service card. The tint page now carries the "Every photo is our own work" line. No empty tint photo boxes are left.
