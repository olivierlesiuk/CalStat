# CalStat — Spec

## Goal (acceptance bar)
A user opens CalStat on mobile (`375px`) or desktop (`1280px+`), chooses a metric (**Calories**, **Sugar**, or **Caffeine / Theine**), searches or filters ~50 curated foods and drinks, adjusts the serving amount/unit, and sees the animated vessel update along with real-world equivalents and healthier swaps. A reviewer can complete this full flow—including toggling Dark Mode, Larger Text, and reading an Information Bulletin modal—in under 2 minutes.

## Users and the one problem
- **User:** Everyday curious or bored users exploring common foods, snacks, fast food, coffees, teas, and drinks on mobile (`375px`) or desktop (`1280px+`) in English.
- **Problem today:** Standard nutrition labels are dry and abstract—it is hard to visualize what grams of sugar, calories, or milligrams of caffeine actually mean in real life without bloated apps or AI chatbots.
- **What changes for them with this app:** Users get a fast, zero-runtime-AI educational web utility with vessel pouring/scaling animations, real-world equivalents (sugar cubes, daily intake %, caffeine dose effects), and clickable healthier swaps.

## Invariants (rules that never break)
- **Zero AI at runtime:** No LLM APIs, prompt boxes, or runtime AI calls; all data lives in static `.json` files.
- **Mobile-first & accessible:** Designed for `375px` to `1280px+`, tap targets >= 44px, visible focus rings, `Escape` closes all modals, and `prefers-reduced-motion` is respected.
- **XSS-safe plain text:** All user search and numeric inputs are sanitized and rendered via `textContent` only—never `innerHTML`.
- **Serving caps & safe math:** Solids cap at `1000 g` (`1 kg`), liquids cap at `1000 ml` (`1 L`); missing numeric values display `"Uh, oh! This information is missing."` instead of `NaN` or `undefined`.
- **Single responsibility:** Every file has one clear job and stays under `300` lines.

## Glossary
| Term | Meaning in this project |
|---|---|
| **Metric** | One of the 3 tracked nutritional dimensions: `calories`, `sugar`, or `caffeine` (labeled `Theine` when `isTea: true`). |
| **Vessel** | Visual container rendered for a product: `mug` (coffee/tea), `glass` (soda/juice/energy drink), `bowl` (soups/stews), or `plate` (solid food). |
| **Sugar Cube** | Real-world sugar equivalent unit where `1 cube = 4 g` of sugar. |
| **Healthier Swap** | Static alternative product `id` linked in `products.json` that loads directly into the active view on click. |
| **Bulletin** | Near-fullscreen (`92vw x 90vh`) educational overlay modal loaded from `bulletin.json`. |

## Tech decisions
1. **Vanilla HTML5, CSS3, and ES6 Modules.** Why: Zero build overhead, instant load, and native `@keyframes` control. Rejected: React/Next.js because a static 3-page educational utility does not need a virtual DOM or bundler complexity.
2. **Static JSON files (`products.json`, `bulletin.json`) fetched with `cache: 'no-store'`.** Why: Meets the zero-runtime-AI and zero-database constraints cleanly. Rejected: Backend database/API because data is read-only and curated (~50 items).
3. **`localStorage` for UI preferences only.** Why: Persists Dark Mode and Larger Text (`100%` <-> `115%`) across visits without cookies. Rejected: Caching JSON in `localStorage` so data updates always fetch fresh.
4. **Vercel static hosting with `vercel.json` rewrites.** Why: Instant preview deploys and clean fallback routing to `error.html`. Rejected: GitHub Pages because `vercel.json` gives cleaner custom error routing.

## Conflicts & resolutions
- **Rich visualizers + search/unit math vs. `<300` lines per file.** -> Resolution: Split catalog logic (`catalog.js`) from vessel DOM/animation rendering (`visualizer.js`) and data loading (`data.js`). Reason: Keeps each module focused on one concern and under the 300-line ceiling.
- **Non-caffeinated foods vs. 3-metric switcher bar.** -> Resolution: Disable or hide the `Caffeine/Theine` tab and re-center the remaining tabs when a product has no caffeine mode. Reason: Prevents misleading `0 mg` states on items like cooking oil or fries.
- **Large custom serving inputs vs. vessel overflow.** -> Resolution: Clamp numeric inputs to `[0, 1000g/1000ml]` and apply a visual scale ceiling on `plate`/`bowl` animations. Reason: Prevents broken layouts and absurd numbers.

## Data contracts
- Product (`products.json`): `id`, `name`, `brand`, `category`, `modes` (`calories` | `sugar` | `caffeine`), `isTea`, `isHealthyChoice`, `vesselType` (`mug` | `glass` | `plate` | `bowl`), `paletteColor`, `description`, `defaultServing` (`amount`, `unit`, `label`), `density` (`gramsPerTeaspoon`, `gramsPerTablespoon`), `per100` (`kcal`, `sugar_g`, `caffeine_mg`), `alternatives` (`string[]`).
- Data layer (`public/js/data.js`): `getProducts()`, `getProductById(id)`, `getBulletin()`.
- Storage layer (`public/js/storage.js`): `getTheme()`, `setTheme(theme)`, `getTextScale()`, `setTextScale(scale)`.

## File manifest
| File | Its one job |
|---|---|
| `vercel.json` | Clean routing and fallback to `error.html` |
| `public/index.html` | Minimalist landing page and general bulletin modal shell |
| `public/mode.html` | 3-metric selection screen and metric bulletin modal shell |
| `public/catalog.html` | Search, category filter, serving controls, visualizer stage, and swaps |
| `public/error.html` | Styled fallback error page for broken routes or missing JSON |
| `public/assets/data/bulletin.json` | Educational text for General, Calories, Sugar, and Caffeine bulletins |
| `public/assets/data/products.json` | ~50 curated products with nutrition, vessel types, densities, and swaps |
| `public/css/theme.css` | Berry E-Reader design tokens, light/dark palettes, and text scaling |
| `public/css/animations.css` | Drink pour (`mug`/`glass`) and food slide/scale (`plate`/`bowl`) keyframes |
| `public/js/storage.js` | `localStorage` persistence for dark mode and text scale |
| `public/js/data.js` | Fresh JSON fetching, schema guards, and missing-value formatting |
| `public/js/nav.js` | Shared top navigation bar, theme/text toggles, and `EN` language placeholder |
| `public/js/mode-select.js` | Metric card selection, hover/tap "More info" buttons, and metric modals |
| `public/js/catalog.js` | Sanitized fuzzy search, category filtering, unit converter, and swaps |
| `public/js/visualizer.js` | Vessel rendering, RGBA liquid shading, animation replay, and Theine rule |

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

## Milestone plan
- **M01:** Idea -> Spec (`SPEC.md`, `PHASE_LOG.md`, milestone plans)
- **M02:** Empty app end to end (`vercel.json`, `theme.css`, `index.html`, `error.html`)
- **M03:** Data contracts + fake data (`storage.js`, `data.js`, `bulletin.json`, 5-item `products.json`)
- **M04:** First screens read-only (`nav.js`, `index.html` modal, `mode.html`, `mode-select.js`)
- **M05:** Real data (~50 products in `products.json` + referential integrity check)
- **M06:** Catalog, safe search & serving math (`catalog.html`, `catalog.js`)
- **M07:** Visualizers, animations & edges (`animations.css`, `visualizer.js`, Theine rule)
- **M08:** Demo & final polish (`README.md`, 44px/focus/error audit, final `PHASE_LOG.md`)

## Out of scope
- User accounts, authentication, or cloud database — never (static JSON architecture)
- Runtime AI / LLM APIs or free-text nutrition estimation — never (zero runtime AI invariant)
- Active multi-language translations (`PL`, `ES`, `DE`) — placeholder dropdown only in M04, full localization after course
- Custom user-submitted products — never
```[cite: 1, 2]