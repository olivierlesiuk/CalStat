# CalStat — Spec

## Goal (acceptance bar)
A user opens CalStat on mobile (`375px`) or desktop (`1280px+`) in English, Polish, Spanish, or German; chooses a metric (**Calories**, **Sugar**, or **Caffeine / Theine**); searches or filters an expanded catalog of at least 100 curated foods and drinks; adjusts the serving amount/unit; and sees the animated vessel update along with real-world equivalents and healthier swaps. They can also estimate adult TDEE from personal inputs and compare product calories/macros with their saved estimate. A reviewer can complete the main flows—including changing language, toggling Dark Mode and Larger Text, and reading an Information Bulletin—in under 2 minutes. The interface should feel cozy, polished, and spacious without large areas of unintended emptiness.

## Users and the one problem
- **User:** Everyday curious or bored users exploring common foods, snacks, fast food, coffees, teas, and drinks in English, Polish, Spanish, or German on mobile (`375px`) or desktop (`1280px+`).
- **Problem today:** Standard nutrition labels are dry and abstract—it is hard to visualize what grams of sugar, calories, or milligrams of caffeine actually mean in real life without bloated apps or AI chatbots.
- **What changes for them with this app:** Users get a fast, zero-runtime-AI educational web utility with vessel pouring/scaling animations, real-world equivalents (sugar cubes, personal TDEE %, caffeine dose effects), clickable healthier swaps, and an educational adult TDEE estimator.

## Invariants (rules that never break)
- **Zero AI at runtime:** No LLM APIs, prompt boxes, or runtime AI calls; all data lives in static `.json` files.
- **Mobile-first & accessible:** Designed for `375px` to `1280px+`, tap targets >= 44px, visible focus rings, `Escape` closes all modals, and `prefers-reduced-motion` is respected. Motion is limited to one-time entrance/reveal effects and visualizer feedback, using `transform`, `opacity`, and `filter`; essential content remains visible without JavaScript.
- **Visualizer replay control:** Keep the localized, keyboard-operable 44px play control absolutely positioned inside the visualizer stage so it never changes document flow and survives visualizer redraws.
- **XSS-safe plain text:** All user search and numeric inputs are sanitized and rendered via `textContent` only—never `innerHTML`.
- **Serving caps & safe math:** Solids cap at `1000 g` (`1 kg`), liquids cap at `1000 ml` (`1 L`); missing numeric values display `"Uh, oh! This information is missing."` instead of `NaN` or `undefined`.
- **Single responsibility:** Every file has one clear job. Keep modules focused and short where practical; there is no hard line-count ceiling.

## Glossary
| Term | Meaning in this project |
|---|---|
| **Metric** | One of the 3 tracked nutritional dimensions: `calories`, `sugar`, or `caffeine` (labeled `Theine` when `isTea: true`). |
| **Vessel** | Visual container rendered for a product: `mug` (coffee/tea), `glass` (soda/juice/energy drink), `bowl` (soups/stews), or `plate` (solid food). |
| **Sugar Cube** | Real-world sugar equivalent unit where `1 cube = 4 g` of sugar. |
| **Healthier Swap** | Static alternative product `id` linked in `products.json` that loads directly into the active view on click. |
| **Bulletin** | Near-fullscreen (`92vw x 90vh`) educational overlay modal loaded from `bulletin.json`. |
| **TDEE** | Estimated total daily energy expenditure, calculated from a resting-energy formula and an activity multiplier. |
| **Macro split** | A selected percentage allocation of target calories to protein, carbohydrates, and fat, converted to grams per day. |

## Tech decisions
1. **Vanilla HTML5, CSS3, and ES6 Modules.** Why: Zero build overhead, instant load, and native `@keyframes` control. Rejected: React/Next.js because a static four-page educational utility does not need a virtual DOM or bundler complexity.
2. **Static JSON files (`products.json`, `bulletin.json`) fetched with `cache: 'no-store'`.** Why: Meets the zero-runtime-AI and zero-database constraints cleanly. Rejected: Backend database/API because data is read-only and curated (~50 items).
3. **`localStorage` for UI preferences and the user's TDEE profile.** Why: Persists Dark Mode, Larger Text (`100%` <-> `115%`), and the user's editable estimate across pages without accounts or cookies. Product and bulletin JSON remain fetched fresh and are never cached there.
4. **Vercel static hosting with `public/` as output and a root `404.html`.** Why: Existing HTML/asset URLs resolve directly, while Vercel serves the custom not-found page only for missing files. Do not rewrite valid files through a catch-all.
5. **Explicit static pages for `en`, `pl`, `es`, and `de`.** Give each locale crawlable page URLs and translated interface/content, with links between equivalent pages. This supports indexing without runtime translation or server-side rendering.
6. **A long-scroll localized homepage with static feature destinations.** Keep discovery and orientation in one navigable page with in-page anchors, while catalog and TDEE tools retain their dedicated static routes and complete existing interactions.

## Conflicts & resolutions
- **Rich visualizers + search/unit math.** -> Resolution: Split catalog logic (`catalog.js`) from vessel DOM/animation rendering (`visualizer.js`) and data loading (`data.js`). Reason: Keeps each module focused on one concern and easier to understand and test.
- **Non-caffeinated foods vs. 3-metric switcher bar.** -> Resolution: Disable or hide the `Caffeine/Theine` tab and re-center the remaining tabs when a product has no caffeine mode. Reason: Prevents misleading `0 mg` states on items like cooking oil or fries.
- **Large custom serving inputs vs. vessel overflow.** -> Resolution: Clamp numeric inputs to `[0, 1000g/1000ml]` and apply a visual scale ceiling on `plate`/`bowl` animations. Reason: Prevents broken layouts and absurd numbers.
- **Personal energy estimates vs. overclaiming precision.** -> Resolution: Label TDEE and goal values as estimates, show which equation produced them, and explain that activity, body-fat estimates, and individual needs are uncertain. The calculator is for adults only and does not provide medical advice.
- **Large catalog vs. scannability.** -> Resolution: Show no more than five matching product buttons inline; put remaining matches in an accessible, scrollable dialog with compact buttons. Selecting an item closes the dialog before the page focuses or scrolls to the visualizer and starts its entrance animation.
- **Expressive visual design vs. accessibility and performance.** -> Resolution: Use shades of white, emerald, jade, brown, and yellow in light mode, replacing whites with dark greys in dark mode. Keep ambient CSS animations slow and subtle, preserve contrast/focus, and honor reduced-motion. The supplied shimmer and particle pages are inspiration only; do not copy their code or assets.
- **Expanded catalog vs. factual reliability.** -> Resolution: Curate at least 100 unique branded and generic products, validate required data and alternatives, and record trustworthy source references for newly added nutrition data.

## TDEE feature requirements (M08)
- Add a `tdee.html` page and a shared navigation link. Add a compact, noticeable catalog section below the Calories/Sugar/Caffeine metric controls that links to the estimator.
- Inputs: gender/sex equation selection, weekly activity estimate, weight, height, and age. Reject ages under 18 with a clear message; do not calculate or persist a TDEE for minors.
- Calculate and clearly label estimates from at least two established equations (planned: Mifflin-St Jeor and revised Harris-Benedict). Make the selected estimate used for goals explicit. If optional body-fat percentage is supplied, use a recognized lean-mass equation such as Katch-McArdle as an additional estimate; document the equations and activity multipliers in the UI or its bulletin.
- Body-fat input is optional and available in 5-percentage-point increments. Include a calm, non-judgmental visual description for each option and explain that appearance varies with sex, age, genetics, and fat distribution; it is an estimate, not a diagnosis.
- Show a prominent `Your TDEE is: X kcal/day` result. Also show estimated daily targets for weight loss (deficit) and bulking (surplus), with the adjustment clearly stated and editable/selectable rather than implying one target fits everyone.
- Offer clickable named macro splits. After selection, show protein, carbohydrate, and fat grams per day for maintenance TDEE and the chosen deficit/surplus target. Percentages must total 100%; convert calories to grams using 4 kcal/g for protein and carbohydrate and 9 kcal/g for fat.
- Add educational bulletin content about TDEE and body-fat estimates, reachable from the TDEE page.
- Persist the editable TDEE profile in `localStorage` (inputs, chosen equation/estimate, goal adjustment, and macro split). Save changes as the user edits and before internal navigation away; restore the profile on the TDEE page and use it in the catalog.
- Add `protein_g`, `carbs_g`, and `fat_g` values per 100 g/ml to every product. Catalog totals scale with serving size and show the product's calorie percentage against the saved TDEE instead of a generic 2,000 kcal reference. When no TDEE profile exists, explain that the user can create one; do not silently substitute 2,000 kcal.
- Update product data validation to require finite, non-negative macro values and verify the new TDEE profile is validated before use. Keep all calculations client-side; no account, server, or runtime AI is added.

## Final milestone plan (M09 — Demo, Localization & Final Polish)
M09 is planned work. Complete these six steps in order and update `PHASE_LOG.md` with actual implementation and verification results; do not mark work complete before its checks pass.

1. **Layout and usability audit:** Review every page at `375px` and `1280px+`; reduce cramped controls and misalignment; rebalance section widths and content density. The homepage is a long-scroll sequence with locale-aware in-page navigation and contextual links to the full tools. Do not leave 40% or more of a primary section as unintended empty space when existing content can use it. Preserve intentional breathing room. Check 44px tap targets, keyboard focus, text scaling, modal focus/escape behavior, and reduced motion.
2. **Visual system and CSS overhaul:** Replace the current palette/styling with a cohesive cozy, professional system using whites, emerald, jade, brown, and yellow; use dark greys in place of whites in dark mode while retaining readable contrast. Make CSS the primary visual layer. Use shared timing/easing tokens and restrained one-time CSS entrances/visualizer feedback, animating only `transform`, `opacity`, and `filter`; do not add continuous ambient motion. Do not copy reference implementations. Keep rendering lightweight and disable motion for reduced-motion preferences.
3. **Catalog discovery and selection dialog:** Give each product button an accessible, legible colored label or edge marker using that product's JSON `paletteColor`. Show at most five matching product buttons in the catalog view. If more matches exist, provide **Show more**, opening an accessible bulletin-style dialog with compact, scrollable product buttons. Selecting a result closes the dialog fully before focusing/scrolling to the visualizer and starting the same animation as an inline selection. Preserve search, category filters, keyboard operation, focus restoration, safe text rendering, and reduced-motion behavior.
4. **Catalog expansion and data quality:** Expand from 50 products to at least 100 unique entries, mixing recognizable real brands and generic products across existing categories. Use reliable nutrition references and record sources for additions in a maintainable project document. Validate unique IDs, required fields, finite nutrition/macros, palette colors, serving/density values, and alternative references; exercise search, filters, swaps, serving conversions, and empty/no-match states.
5. **Complete localization, static routes, and SEO:** Remove “coming soon” options and support English, Polish, Spanish, and German across navigation, all page copy, controls, errors, dialogs, bulletins, catalog categories/labels, and accessible names. Keep product/brand proper names intact while translating explanatory content. Provide a separate crawlable page set for each locale, locale-aware navigation and saved language preference, translated titles/descriptions, canonical URLs, reciprocal `hreflang` alternates, and localized `WebPage` JSON-LD synchronized with canonical metadata. Add `public/robots.txt` and a sitemap with absolute URLs once the production hostname is established. Publish the existing root `avocado-with-a-smile-svgrepo-com.svg` under `public/`, use it as the favicon, and show it beside the project name in shared navigation. Preserve direct-link fallbacks and unknown-route behavior.
6. **Optimization, final QA, and release readiness:** Audit perceived performance, CSS/asset weight, image/icon sizing, layout shifts, animation cost, contrast, semantic structure, and SEO; address issues with measurable user impact. Run the core flow in all four locales at `375px` and `1280px+`, including catalog dialog selection and delayed focus/animation, accessibility/reduced-motion, TDEE/catalog integration, and route/404 behavior. Verify `robots.txt`, sitemap, favicon, canonical/hreflang tags, and no horizontal overflow. Record results and remaining deployment checks in `PHASE_LOG.md`; production deployment remains deferred until GitHub-to-Vercel release.

### M09 Definition of Done
- All six steps are implemented and recorded as completed in `PHASE_LOG.md`; planned work is not described as built before checks pass.
- All four locale page sets work on direct URL entry and language switching, with translated interface and education content, correct document language, unique SEO metadata, canonical URLs, and reciprocal `hreflang` links.
- The catalog contains at least 100 validated unique branded and generic products, with each product's JSON color applied to an accessible label/marker.
- At most five product buttons appear inline; remaining results open in an accessible **Show more** dialog. Selecting one closes the dialog before focus/scroll and visualizer animation.
- The visual system uses the defined light/dark palette, is spacious and cohesive at target viewports, does not leave 40% or more of primary content sections unintentionally empty, and respects reduced motion.
- Core workflows pass at `375px` and `1280px+`; no horizontal overflow, broken direct routes, runtime errors, keyboard traps, or newly introduced accessibility regressions remain.
- The favicon appears in the browser and beside the project name; `robots.txt`, sitemap, and localized SEO metadata are present and checked.
- Project checks and final browser QA are recorded. Production deployment and production-route confirmation remain explicitly deferred until release.

## Data contracts
- Product (`products.json`): `id`, `name`, `brand`, `category`, `modes` (`calories` | `sugar` | `caffeine`), `isTea`, `isHealthyChoice`, `vesselType` (`mug` | `glass` | `plate` | `bowl`), `paletteColor`, `description`, `defaultServing` (`amount`, `unit`, `label`), `density` (`gramsPerTeaspoon`, `gramsPerTablespoon`), `per100` (`kcal`, `sugar_g`, `caffeine_mg`, `protein_g`, `carbs_g`, `fat_g`), `alternatives` (`string[]`).
- Data layer (`public/js/data.js`): `getProducts()`, `getProductById(id)`, `getBulletin()`.
- Storage layer (`public/js/storage.js`): `getTheme()`, `setTheme(theme)`, `getTextScale()`, `setTextScale(scale)`, and validated TDEE profile get/set helpers.
- TDEE profile: `tdee` must equal the selected equation result (or the rounded average of available results); a disabled advanced selector must use `equation: "average"`.

## File manifest
| File | Its one job |
|---|---|
| `vercel.json` | Publish `public/` as static output without overriding existing files |
| `public/404.html` | Vercel custom not-found page for missing static routes |
| `public/index.html` | Long-scroll discovery homepage and general bulletin modal shell |
| `public/mode.html` | 3-metric selection screen and metric bulletin modal shell |
| `public/catalog.html` | Search, category filter, serving controls, visualizer stage, and swaps |
| `public/tdee.html` | Adult TDEE inputs, estimates, goal targets, macro choices, and education entry points |
| `public/error.html` | Styled fallback error page for broken routes or missing JSON |
| `public/assets/data/bulletin.json` | Educational text for General, Calories, Sugar, Caffeine, TDEE, and body-fat bulletins |
| `public/assets/data/products.json` | M09 catalog of 100+ validated branded and generic products with nutrition/macros, vessel types, densities, and swaps |
| `public/css/theme.css` | Berry E-Reader design tokens, light/dark palettes, and text scaling |
| `public/css/animations.css` | Drink pour (`mug`/`glass`) and food slide/scale (`plate`/`bowl`) keyframes |
| `public/js/motion.js` | One-time, reduced-motion-aware entrance enhancement; content remains visible without it |
| `public/js/locale-data.js` | Translations and localized page titles/descriptions for all supported locales |
| `public/js/storage.js` | `localStorage` persistence for theme/text preferences and validated TDEE profile |
| `public/js/data.js` | Fresh JSON fetching, schema guards, and missing-value formatting |
| `public/js/locale.js` | Locale routing, translated page metadata, canonical/hreflang URLs, and JSON-LD generation |
| `public/js/nav.js` | Shared navigation including TDEE, theme/text toggles, and M09 language switching for `en`, `pl`, `es`, and `de` |
| `public/js/mode-select.js` | Metric card selection, hover/tap "More info" buttons, and metric modals |
| `public/js/catalog.js` | Sanitized fuzzy search, category filtering, unit converter, swaps, and TDEE-based calorie/macro display |
| `public/js/tdee.js` | Adult input validation, TDEE state, goal targets, and macro calculations |
| `public/js/tdee-math.js` | Shared pure TDEE equation calculations used by the UI and storage contract validator |
| `public/js/visualizer.js` | Vessel rendering, RGBA liquid shading, animation replay, and Theine rule |
| `public/robots.txt` | Allow crawling of the public static site; add a sitemap URL after production domain and sitemap are finalized |
| `public/sitemap.xml` | M09 deliverable: canonical URLs for all localized static pages |

## Screens (wireframe at 375px)
### 1. Landing Page (`public/index.html`)
+---------------------------------------+
| CalStat  [Metrics][Catalog][🌙][A+][EN]|
+---------------------------------------+
|               CalStat                 |
|  Explore everyday foods and drinks    |
|  to see calories, sugar & caffeine.   |
|        [   Start Exploring   ]        |
|        [ Information Bulletin ]       |
+---------------------------------------+

### 2. Metric Selection (`public/mode.html`)
+---------------------------------------+
| CalStat  [Metrics][Catalog][🌙][A+][EN]|
+---------------------------------------+
|  +---------------------------------+  |
|  | CALORIES            [More info] |  |
|  +---------------------------------+  |
|  +---------------------------------+  |
|  | SUGAR               [More info] |  |
|  +---------------------------------+  |
|  +---------------------------------+  |
|  | CAFFEINE / THEINE   [More info] |  |
|  +---------------------------------+  |
+---------------------------------------+

### 3. Catalog & Visualizer (`public/catalog.html`)
+---------------------------------------+
| CalStat  [Metrics][Catalog][🌙][A+][EN]|
+---------------------------------------+
| [ Calories ] [ Sugar ] [ Caffeine ]   |
| [ Search food or drink... ] [Browse]  |
| (All) (Coffees) (Teas) (Fast Food)... |
+---------------------------------------+
|  +---------------------------------+  |
|  |   [ Vessel: Mug/Glass/Plate ]   |  |
|  +---------------------------------+  |
|  Coca-Cola Classic (1 can - 330 ml)   |
|  Amount: [ 330 ] [ ml v ]             |
|  [========o-------------------]       |
|  Impact: 8.7 sugar cubes (35 g)       |
|  Swaps: [Sparkling Water][Green Tea]  |
+---------------------------------------+
| Estimate your needs: [TDEE calculator]|

## Milestone plan

### 4. TDEE Estimator (`public/tdee.html`, planned for M08)
- Inputs for gender/sex equation, weekly activity, weight, height, age (18+), and optional body-fat percentage.
- Shows labeled equation estimates and the selected daily TDEE prominently, then adjustable deficit/surplus targets.
- Provides clickable macro splits and shows grams/day for maintenance and the selected goal.
- Includes TDEE/body-fat educational bulletin access and a clear saved-profile state.
- **M01:** Idea -> Spec (`SPEC.md`, `PHASE_LOG.md`, milestone plans)
- **M02:** Empty app end to end (`vercel.json`, `theme.css`, `index.html`, `error.html`)
- **M03:** Data contracts + fake data (`storage.js`, `data.js`, `bulletin.json`, 5-item `products.json`)
- **M04:** First screens read-only (`nav.js`, `index.html` modal, `mode.html`, `mode-select.js`)
- **M05:** Real data (~50 products in `products.json` + referential integrity check)
- **M06:** Catalog, safe search & serving math (`catalog.html`, `catalog.js`)
- **M07:** Visualizers, animations & edges (`animations.css`, `visualizer.js`, Theine rule)
- **M08:** Adult TDEE estimator and catalog integration (`tdee.html`, `tdee.js`, saved profile, equation estimates, macro splits, product macros, TDEE-based catalog percentages, educational bulletins)
- **M09:** Six-step demo, localization, and final-polish plan above; complete its Definition of Done before production deployment.

## Out of scope
- User accounts, authentication, or cloud database — never (static JSON architecture)
- Runtime AI / LLM APIs or free-text nutrition estimation — never (zero runtime AI invariant)
- Custom user-submitted products — never
```[cite: 1, 2]