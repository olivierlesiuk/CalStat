# CalStat — Detailed 8-Milestone Implementation Plan (`MILESTONES.md`)

**Project:** `CalStat`  
**Deployment Target:** Vercel (Static Site / Zero Runtime AI / Zero Backend Database)  
**Design Inspiration:** Berry E-Reader (`siteinspire.com/website/13688-berry-ereader`)  
**Session Cadence:** 8 sessions × 2 hours (`0:00–0:15` read spec & log, `0:15–1:30` build within AI budget, `1:30–1:50` Definition of Done checks, `1:50–2:00` write `PHASE_LOG.md` & commit).  
**Global Invariants:**
1. **Zero AI at Runtime:** No LLM APIs, no prompt boxes, no runtime AI calls.
2. **English-Only Code & Data:** All UI copy, JSON datasets, identifiers, and comments in English (with `EN` language switcher placeholder for `PL`, `ES`, `DE — Coming soon`).
3. **One Concern Per File, Under 300 Lines:** Every `.html`, `.css`, and `.js` file stays strictly under 300 lines.
4. **XSS & Input Safety:** Zero `innerHTML` with raw user strings; strict plain-text rendering (`textContent`) and numeric clamping.
5. **Mobile-First Accessibility:** Designed for `375px` up to `1280px+`, tap targets $\ge 44\text{px}$, visible keyboard focus rings, smooth root font scaling (`100%` $\leftrightarrow$ `115%`), Dark Mode persistence via `localStorage`, and `Escape` key closing all modals.

---

## Milestone Overview Table

| # | Milestone | Core Focus | Target Files (Max 4/session) | AI Load |
| --- | --- | --- | --- | --- |
| **M01** | **Idea → Spec** | Formalize `SPEC.md` with acceptance bar, tech decisions, conflicts, invariants, data contracts, file manifest, and `375px` wireframes. | `SPEC.md`, `PHASE_LOG.md`, `MILESTONES.md` | Low |
| **M02** | **Empty App, End to End** | Prove static routing, Berry E-Reader design tokens, Light/Dark palettes, smooth font scaling, and Vercel deploy. | `vercel.json`, `public/css/theme.css`, `public/index.html`, `public/error.html` | Low–Med |
| **M03** | **Data Contracts + Mock Data** | Build `storage.js` and `data.js` with strict validation, missing-value fallbacks, full `bulletin.json`, and 5-item mock `products.json`. | `public/js/storage.js`, `public/js/data.js`, `public/assets/data/bulletin.json`, `public/assets/data/products.json` | Medium |
| **M04** | **First Screens (Read-Only)** | Build shared nav (`nav.js`), landing page near-fullscreen bulletin modal (`index.html`), and 3-metric selector + hover `"More info"` modals (`mode.html`). | `public/js/nav.js`, `public/index.html`, `public/mode.html`, `public/js/mode-select.js` | Medium |
| **M05** | **Real Data (~50 Products)** | Populate ~50 curated products across all 15 drink/food categories with densities, `vesselType`, `paletteColor`, `isTea`, `isHealthyChoice`, and verified `alternatives`. | `public/assets/data/products.json`, `public/js/data.js` | Medium |
| **M06** | **Catalog, Search & Serving Math** | Build `catalog.html` & `catalog.js`: sanitized fuzzy search, `:( ` empty state, dynamic categories, disabled/centered Caffeine tab, unit converter (`1000g`/`1000ml` cap), equivalents, and clickable swaps. | `public/catalog.html`, `public/js/catalog.js` | Medium |
| **M07** | **Visualizers, Animations & Edges** | Build `animations.css` & `visualizer.js`: `mug`/`glass` color-shaded pour, `isTea` **Theine** label + molecule note, `plate`/`bowl` slide & capped scale, and `prefers-reduced-motion`. | `public/css/animations.css`, `public/js/visualizer.js`, `public/catalog.html` | Medium |
| **M08** | **Demo & Final Polish** | Verify `44px` tap targets, focus rings, missing-JSON error routing, `<300` line limits, write `README.md`, and run final Vercel demo. | `README.md`, `PHASE_LOG.md` (+ max 2 bugfix files if needed) | Low |

---

## M01 — Idea → Spec

### Goal
At the end of these 2 hours, `SPEC.md` is complete and structured around the 10 spec principles so a reviewer can understand what CalStat does, who uses it, and verify the acceptance bar in under 2 minutes.

### Reads (Before Starting)
- Existing draft `calstat_project_specification.md`
- `Spec & Milestones Template for Your Project.md`

### Files (Max 4)
| File | New / Changed | Its One Job |
| --- | --- | --- |
| `SPEC.md` | changed | Complete project specification: 1-sentence acceptance bar, target user/problem, invariants, glossary, tech decisions with rejected alternatives, conflicts & resolutions, data contracts, file manifest, `375px` wireframes, and explicit out-of-scope list. |
| `MILESTONES.md` | new | Detailed 8-milestone execution roadmap (`M01`–`M08`). |
| `PHASE_LOG.md` | new | Session-by-session engineering progress log (newest entry on top). |
| `.github/copilot-instructions.md` | new | Repository-level guardrails enforcing zero runtime AI, `<300` lines per file, plain-text XSS safety, and Berry E-Reader styling. |

### Behavior & Content Details
- **Acceptance Bar:** *"A casual user opens CalStat on mobile (`375px`) or desktop, chooses Calories, Sugar, or Caffeine/Theine, searches or browses ~50 everyday foods and drinks, adjusts serving amounts up to $1000\text{ g}$ / $1000\text{ ml}$ with instant vessel pour/scale animations and real-world equivalents (sugar cubes, daily %, physiological notes), and swaps to a healthier alternative—verifiable by a reviewer in under 2 minutes."*
- **Tech Decisions (with rejected alternatives):**
  1. **Vanilla HTML5 + CSS3 + ES Modules (no framework).** Why: Instant static loading on Vercel, zero build step overhead, and effortless adherence to `<300` lines per file. Rejected: React/Next.js because bundling and hydration add unnecessary complexity for a 4-page static JSON utility.
  2. **Static JSON files (`products.json`, `bulletin.json`) fetched with `cache: 'no-store'`.** Why: Zero database hosting cost, instant local editing, and fresh updates on every visit. Rejected: Supabase/Firebase because user accounts and server writes are out of scope.
  3. **Pure CSS `@keyframes` + inline SVG/DOM vessels.** Why: Smooth 60fps drink pour and dish scale animations with native `@media (prefers-reduced-motion: reduce)` support. Rejected: Canvas/WebGL libraries (Three.js/Pixi) due to bundle weight and accessibility friction.
- **Conflicts & Resolutions:**
  1. **Rich Catalog Logic vs. `<300` Lines Per File Rule.** $\rightarrow$ Resolution: Split catalog state/math/search (`catalog.js`) strictly from SVG/CSS vessel rendering and Tea/Theine display logic (`visualizer.js`). Reason: Keeps each module readable, testable, and under 300 lines.
  2. **Hover `"More info"` Buttons vs. Mobile Touchscreens (`375px`).** $\rightarrow$ Resolution: Reveal `"More info"` on CSS `:hover` and `:focus-within` on desktop, and ensure it is visible/tappable directly on touch viewports without requiring a hover state. Reason: Prevents hidden controls on mobile devices.
  3. **Non-Caffeinated Products vs. Top Metric Switcher (`Calories` / `Sugar` / `Caffeine`).** $\rightarrow$ Resolution: When a selected product does not include `"caffeine"` in `modes`, disable or cleanly hide the Caffeine/Theine tab and re-center the remaining two tabs. Reason: Prevents dead-end `$0\text{ mg}$` views for items like cooking oil or fries.

### AI Budget
- Chat requests: max 3 (use AI only to challenge gaps in data contracts or edge-case rules; write decisions yourself).

### Definition of Done
- [ ] `SPEC.md` includes all 10 required sections from the template.
- [ ] Every file in the manifest has a single responsibility and a `<300` line limit.
- [ ] `PHASE_LOG.md` entry written and committed as `M01: finalize spec, invariants, and milestone plans`.

### Out of Scope (This Milestone)
- Any HTML, CSS, or JavaScript implementation $\rightarrow$ `M02`–`M07`.

---

## M02 — Empty App, End to End

### Goal
At the end of these 2 hours, the static site runs locally and deploys cleanly to Vercel with Berry E-Reader design tokens, Light/Dark palettes, smooth font scaling CSS, landing shell (`index.html`), and styled fallback page (`error.html`).

### Reads (Before Starting)
- `SPEC.md` (Visual Direction & UI/UX Inspiration, Site Architecture & Pages, Error Page)
- `PHASE_LOG.md` (`M01`)

### Files (Max 4)
| File | New / Changed | Its One Job |
| --- | --- | --- |
| `vercel.json` | new | Configure clean static serving from `public/` and custom `404` routing to `/error.html`. |
| `public/css/theme.css` | new | Define Berry E-Reader minimalist design tokens: Light Mode (warm paper/off-white background, soft-gray/cream surfaces, high-contrast charcoal ink, calm botanical/editorial accent), Dark Mode (`[data-theme="dark"]` deep charcoal/ink background, muted slate surfaces, warm off-white text), smooth root font scaling (`100%` $\leftrightarrow$ `115%` via CSS `transition`), $\ge 44\text{px}$ tap targets, and high-visibility `:focus-visible` rings. |
| `public/index.html` | new | Minimalist landing page skeleton with shared nav placeholder, project title (`CalStat`), concise 2-sentence introduction, primary **Start Exploring** CTA ($\rightarrow$ `mode.html`), secondary **Information Bulletin** trigger button, and empty near-fullscreen modal shell (`~92vw × 90vh`). |
| `public/error.html` | new | Styled fallback error page inheriting `theme.css` (supports Dark Mode & Larger Text), displaying a calm editorial error message and a **Return Home** (`index.html`) button. |

### Behavior
- **Theme & Scaling:** Applying `data-theme="dark"` or `data-scale="large"` on `<html>` smoothly transitions colors and scales typography from `100%` to `115%` without horizontal overflow at `375px`.
- **Routing & Error Fallback:** Opening `/` serves `index.html`; navigating to a broken path (e.g., `/does-not-exist`) serves `error.html`.

### AI Budget
- Chat requests: max 3 (CSS custom property palette tuning and `vercel.json` route config).

### Test Plan
- [ ] Manual: Open `index.html` at `375px` and `1280px` width; verify zero horizontal scrollbars and $\ge 44\text{px}$ button heights.
- [ ] Manual: Toggle `data-theme="dark"` and `data-scale="large"` in DevTools; verify smooth transition and readable contrast.
- [ ] Deploy: Push to Vercel and confirm both `/` and `/nonexistent-route` render as expected.

### Definition of Done
- [ ] Local preview and Vercel deployment load with zero console or network errors.
- [ ] Every file is under 300 lines with one job each.
- [ ] `PHASE_LOG.md` entry written and committed as `M02: scaffold Berry theme tokens, landing shell, error page, and Vercel config`.

### Out of scope (This Milestone)
- JavaScript interactivity (`nav.js`, `storage.js`, modal fetching) $\rightarrow$ `M03` & `M04`.

---

## M03 — Data Contracts + Mock Data

### Goal
At the end of these 2 hours, `storage.js` and `data.js` enforce the exact data contracts for preferences, bulletins, and products using `bulletin.json` and a 5-item mock `products.json`, verified via console assertions.

### Reads (Before Starting)
- `SPEC.md` (Data Contracts & Error Handling, Shared Navigation Bar, Main Information Bulletin Modal)
- `PHASE_LOG.md` (`M02`)

### Files (Max 4)
| File | New / Changed | Its One Job |
| --- | --- | --- |
| `public/js/storage.js` | new | Read/write `localStorage` keys (`calstat_theme`: `'light' \| 'dark'`, `calstat_text_scale`: `'normal' \| 'large'`) with safe `try/catch` fallback if storage is blocked. |
| `public/js/data.js` | new | Fetch `./assets/data/products.json` and `./assets/data/bulletin.json` with `cache: 'no-store'` (fresh every visit), validate schemas, format missing numeric fields as `"Uh, oh! This information is missing."` instead of `NaN`/`undefined`, and trigger graceful fallback/redirect on broken JSON. |
| `public/assets/data/bulletin.json` | new | Structured educational copy for the 4 bulletins: `general` (overview of nutrition literacy & visual portion awareness), `calories` (caloric deficit/surplus, body weight, energy, long-term health), `sugar` (metabolic risks of excess added sugar without demonizing natural sugars or occasional treats), and `caffeine` (risks of excessive intake alongside safe daily limits and positive cognitive/physical benefits in healthy doses). |
| `public/assets/data/products.json` | new | Initial 5 representative products covering all structural variations: 1 coffee (`vesselType: "mug"`), 1 tea (`vesselType: "mug"`, `isTea: true`), 1 soda (`vesselType: "glass"`), 1 healthy snack (`isHealthyChoice: true`, `vesselType: "plate"`), and 1 soup/bowl item (`vesselType: "bowl"`). |

### Data Contracts (Enforced in `data.js`)
```javascript
// Product Contract
{
  id: "coca-cola-classic-330",
  name: "Coca-Cola Classic",
  brand: "Coca-Cola",
  category: "Soft Drinks",
  modes: ["calories", "sugar", "caffeine"], // subset of ["calories", "sugar", "caffeine"]
  isTea: false,
  isHealthyChoice: false,
  vesselType: "glass", // "mug" | "glass" | "plate" | "bowl"
  paletteColor: "rgba(58, 28, 18, 0.92)",
  description: "Classic carbonated cola beverage sweetened with sugar.",
  defaultServing: { amount: 330, unit: "ml", label: "1 can (330 ml)" },
  density: { gramsPerTeaspoon: 5, gramsPerTablespoon: 15 },
  per100: { kcal: 42, sugar_g: 10.6, caffeine_mg: 9.7 },
  alternatives: ["sparkling-water-lemon", "iced-green-tea-unsweetened"]
}
```

### Behavior
- **Fresh Data:** Every page visit fetches fresh JSON without stale `localStorage` data caching.
- **Missing Numeric Values:** If `kcal`, `sugar_g`, or `caffeine_mg` is `null`, `undefined`, or `NaN`, `formatMetricValue()` returns `"Uh, oh! This information is missing."`.
- **Corrupt/Missing JSON:** `getProducts()` throws a structured error caught by callers to redirect cleanly to `error.html`; `getBulletin()` returns a built-in fallback object if `bulletin.json` fails.

### AI Budget
- Chat requests: max 4 (schema validator helper and writing educational copy for `bulletin.json`).

### Test Plan
- [ ] Test: Import `data.js` in browser console; verify `getProducts()` returns 5 valid items and `getBulletin()` returns all 4 sections (`general`, `calories`, `sugar`, `caffeine`).
- [ ] Test: Pass a mock object with `sugar_g: null` to the formatter; verify output is `"Uh, oh! This information is missing."`.

### Definition of Done
- [ ] `storage.js` and `data.js` pass all console checks with zero uncaught promise rejections.
- [ ] Every file is under 300 lines with one job each.
- [ ] `PHASE_LOG.md` entry written and committed as `M03: implement storage, data validation layer, bulletin.json, and mock products`.

### Out of scope (This Milestone)
- Full ~50 product catalog $\rightarrow$ `M05`; DOM rendering of pages $\rightarrow$ `M04` & `M06`.

---

## M04 — First Screens (Read-Only)

### Goal
At the end of these 2 hours, users can navigate between `index.html` and `mode.html`, toggle Dark Mode and Larger Text persistently, read the near-fullscreen General Bulletin modal on `index.html`, and explore the 3 metric cards + hover/tap `"More info"` modals on `mode.html` at `375px`.

### Reads (Before Starting)
- `SPEC.md` (4.1 Shared Navigation Bar, 4.2 Landing Page, 4.3 Metric Selection Screen)
- `PHASE_LOG.md` (`M03`)

### Files (Max 4)
| File | New / Changed | Its One Job |
| --- | --- | --- |
| `public/js/nav.js` | new | Inject/bind shared top navigation across all pages: `CalStat` brand link (`index.html`), `Explore Metrics` (`mode.html`), `Catalog` (`catalog.html`), Dark Mode toggle, Larger Text toggle (`100%` $\leftrightarrow$ `115%`), and `EN` language switcher dropdown (`PL`, `ES`, `DE — Coming soon`). |
| `public/index.html` | changed | Connect `nav.js` and wire the **Information Bulletin** button to open the near-fullscreen (`~92vw × 90vh`) scrollable modal populated from `getBulletin().general` (with built-in fallback summary if fetch fails). |
| `public/mode.html` | new | Metric selection screen presenting three primary interactive cards (**Calories**, **Sugar**, **Caffeine / Theine**) and a near-fullscreen modal container. |
| `public/js/mode-select.js` | new | Handle hover/focus/tap reveal of the `"More info"` button at the bottom of each card, open metric-specific bulletin modals (`calories`, `sugar`, `caffeine`), close modals via Close button / backdrop click / `Escape` key, and navigate to `catalog.html?mode=<calories\|sugar\|caffeine>` on card click. |

### Behavior
- **Modal Accessibility:** Opening any modal moves focus inside the modal, traps/manages focus cleanly, closes on backdrop click, Close button, or `Escape` key, and restores focus to the trigger button.
- **Card Interaction (`mode.html`):** Hovering over a metric card smoothly reveals `"More info"` at the bottom; clicking `"More info"` opens the metric bulletin *without* triggering page navigation; clicking anywhere else on the card navigates to `catalog.html?mode=<metric>`.

### AI Budget
- Chat requests: max 5 (accessible modal controller + responsive 3-card layout and hover/tap reveal transitions).

### Test Plan
- [ ] Manual: Open `index.html` at `375px`, click **Information Bulletin**, scroll content, and press `Escape` to close.
- [ ] Manual: Toggle Dark Mode and Larger Text on `index.html`, click **Start Exploring**, and verify both settings remain active on `mode.html`.
- [ ] Manual: Hover/focus each card on `mode.html`, click `"More info"` to read its tailored bulletin, close it, then click the **Sugar** card and confirm URL becomes `catalog.html?mode=sugar`.

### Definition of Done
- [ ] `index.html` and `mode.html` work end-to-end on mobile (`375px`) and desktop (`1280px`) with zero console errors.
- [ ] Every file is under 300 lines with one job each.
- [ ] `PHASE_LOG.md` entry written and committed as `M04: build shared nav, landing bulletin modal, and metric selector`.

### Out of scope (This Milestone)
- `catalog.html` and product search/serving math $\rightarrow$ `M06`.

---

## M05 — Real Data (~50 Products)

### Goal
At the end of these 2 hours, `products.json` contains ~50 realistic, nutritionally accurate products spanning all 15 specified drink and food categories, with verified `alternatives` IDs, product-specific spoon densities, and vessel metadata.

### Reads (Before Starting)
- `SPEC.md` (4.4 Dynamic Categories, 4.5 Interactive Serving & Unit Converter, 4.6 Visualizers, 5.1 Schema)
- `PHASE_LOG.md` (`M04`)

### Files (Max 4)
| File | New / Changed | Its One Job |
| --- | --- | --- |
| `public/assets/data/products.json` | changed | Expand dataset to ~50 curated products across all required categories: **Drinks / Caffeine focus** (`Coffees`, `Teas`, `Energy Drinks`, `Soft Drinks`, `Juices`, `Popular Drink Brands`) and **Food / Sugar & Calories focus** (`Dishes`, `Fruits`, `Vegetables`, `Meats`, `Pastries`, `Oils & Condiments`, `Snacks`, `Candy`, `Fast Food`). |
| `public/js/data.js` | changed | Add `validateCatalogIntegrity(products)` helper verifying that every `alternatives` ID resolves to an existing product ID, `isHealthyChoice: true` items exist across categories, `isTea: true` is set on teas, and `density` values are realistic (e.g., honey/oil vs. flour/water). |

### Dataset Coverage Checklist
- **Teas (`isTea: true`, `vesselType: "mug"` or `"glass"`):** e.g., Matcha Latte, Earl Grey Tea, Unsweetened Iced Green Tea, Sweetened Bottled Peach Tea.
- **Coffees (`vesselType: "mug"` or `"glass"`):** e.g., Black Filter Coffee, Espresso, Caramel Macchiato, Canned Iced Latte.
- **Energy Drinks, Soft Drinks, Juices, Popular Drink Brands (`vesselType: "glass"`):** e.g., Red Bull, Monster Energy, Coca-Cola Classic, Sprite, Orange Juice 100%, Sparkling Lemon Water.
- **Bowls (`vesselType: "bowl"`):** e.g., Traditional Polish Żurek, Oatmeal with Berries, Ramen Soup, Greek Yogurt Bowl.
- **Plates (`vesselType: "plate"`):** e.g., Cheeseburger, French Fries, Croissant, Glazed Donut, Milk Chocolate Bar, Olive Oil, Butter, Apple, Banana, Grilled Chicken Breast, Steamed Broccoli, Potato Chips.
- **Healthy Choices (`isHealthyChoice: true`):** At least 10–12 items across drinks and foods that act as targets for `alternatives` and display the `"Good choice!"` badge.

### AI Budget
- Chat requests: max 5 (generating structured JSON batches of ~15–20 products per prompt to stay accurate and avoid truncation).

### Test Plan
- [ ] Test: Run `getProducts().then(validateCatalogIntegrity)` in DevTools console; confirm `0` missing `alternatives` IDs, `0` invalid `vesselType`s, and `~50` total items.

### Definition of Done
- [ ] `products.json` is valid JSON with ~50 products covering all 15 categories.
- [ ] `data.js` remains under 300 lines.
- [ ] `PHASE_LOG.md` entry written and committed as `M05: populate full 50-item product dataset and integrity check`.

### Out of scope (This Milestone)
- `catalog.html` UI and unit conversion math $\rightarrow$ `M06`.

---

## M06 — Catalog, Search & Serving Math (Interact)

### Goal
At the end of these 2 hours, `catalog.html` and `catalog.js` let users switch metrics, search safely with typo tolerance, filter categories, adjust serving amounts via slider or typed input (clamped to $1000\text{ g}$ / $1000\text{ ml}$), view real-world equivalents, and click healthier swaps.

### Reads (Before Starting)
- `SPEC.md` (4.4 Search, Catalog & Product View, 4.5 Interactive Serving & Unit Converter)
- `PHASE_LOG.md` (`M05`)

### Files (Max 4)
| File | New / Changed | Its One Job |
| --- | --- | --- |
| `public/catalog.html` | new | Catalog & interactive product workspace: top metric switcher (`Calories` / `Sugar` / `Caffeine`), sanitized search input + **"Browse All"** button, dynamic category filter pills, product list/grid, visualizer stage placeholder, serving unit selector + slider/editable number input, real-world equivalents panel, and healthier alternatives / `"Good choice!"` section. |
| `public/js/catalog.js` | new | State controller for active metric (`?mode=` URL param), normalized typo-tolerant fuzzy search (Levenshtein/subsequence matching ignoring case & extra spaces), XSS-safe DOM creation (`textContent` only), `:( ` empty state, disabled/centered Caffeine tab when product lacks caffeine, bidirectional serving slider + typed input clamping, real-world equivalents math, and clickable swaps. |

### Detailed Behavior Rules
1. **Top Metric Switcher:**
   - Reads initial `?mode=calories|sugar|caffeine` from URL (defaults to `calories`).
   - When the active product does **not** have `"caffeine"` in `modes` (e.g., olive oil, fries), the **Caffeine/Theine** tab is disabled/hidden and the remaining two tabs re-center cleanly.
2. **Search & Security:**
   - Matches `name`, `brand`, and `category` while ignoring case, extra whitespace, and minor typos (e.g., `"cocacola"`, `"expresso"`, `"zurek"`).
   - Strips/escapes any HTML/script characters and renders strictly via `textContent` (zero `innerHTML` with user input).
   - **"Browse All"** button clears the search query and active category filter to show all ~50 items.
   - **0 Matches:** Displays minimalist sad face `:( ` with small muted text below: *"Sorry, we don't have that in our database."*
3. **Interactive Serving & Unit Converter:**
   - Opens at `product.defaultServing` (e.g., `1 can (330 ml)`, `1 mug (250 ml)`, `1 burger (215 g)`).
   - **Liquid units:** `ml`, `fl. oz.` ($1\text{ fl. oz.} = 29.5735\text{ ml}$), `cups` ($1\text{ cup} = 240\text{ ml}$), `spoons` (`teaspoon` $5\text{ ml}$ / `tablespoon` $15\text{ ml}$).
   - **Solid units:** `g`, `oz` ($1\text{ oz} = 28.3495\text{ g}$), `teaspoon` (`density.gramsPerTeaspoon`), `tablespoon` (`density.gramsPerTablespoon`).
   - **Dual Slider + Click-to-Type Input:** Dragging slider updates typed value; clicking value allows typing a custom number; rejects negatives, strips non-numeric characters, rounds to 1–2 decimals, and clamps to `[0, maxCap]` where `maxCap` = $1000\text{ g}$ ($1\text{ kg}$) for solids and $1000\text{ ml}$ ($1\text{ L}$) for liquids (converted proportionally into the active unit).
4. **Real-World Equivalents & Effects:**
   - **Sugar:** Sugar cubes ($1\text{ cube} = 4\text{ g}$, rounded to 1 decimal).
   - **Calories:** `%` of average adult daily intake ($2000\text{ kcal}$ reference).
   - **Caffeine / Theine:** `%` of standard adult daily limit ($400\text{ mg}$ reference) + dynamic physiological effect note based on calculated mg (e.g., `$0\text{ mg}$`: no stimulant effect; `$1–100\text{ mg}$`: mild alertness & focus; `$101–250\text{ mg}$`: noticeable energy & reaction boost; `$251–400\text{ mg}$`: approaching daily adult ceiling; `$>400\text{ mg}$`: exceeds recommended daily limit—risk of jitters/insomnia).
5. **Healthier Swaps & Positive Reinforcement:**
   - If `isHealthyChoice: true`, renders a **"Good choice!"** badge with a short encouraging note at the bottom.
   - Otherwise, renders clickable cards/pills for each `id` in `product.alternatives`; clicking one loads that product immediately and updates serving defaults.

### AI Budget
- Chat requests: max 6 (typo-tolerant fuzzy search helper, unit conversion table, and keeping `catalog.js` cleanly under 300 lines).

### Test Plan
- [ ] Test: Enter `<img src=x onerror=alert(1)>` into search; confirm zero script execution, safe plain-text handling, and `:( ` empty state.
- [ ] Test: Search `"coca cola"` with a typo (`"coka colla"`); confirm Coca-Cola Classic matches.
- [ ] Test: Select French Fries (no caffeine); confirm Caffeine tab disables/hides and remaining tabs center.
- [ ] Test: Type `2500` into serving amount; confirm value clamps to `1000` (`g`/`ml`) or equivalent in `oz`/`fl. oz.`.
- [ ] Test: Click a healthier alternative; confirm active product updates immediately.

### Definition of Done
- [ ] All search, filter, unit conversion, clamping, equivalent, and swap interactions work on `375px` and `1280px`.
- [ ] `catalog.js` and `catalog.html` are each strictly under 300 lines.
- [ ] `PHASE_LOG.md` entry written and committed as `M06: implement catalog search, unit converter, equivalents, and swaps`.

### Out of scope (This Milestone)
- Keyframe liquid pouring and dish scaling animations $\rightarrow$ `M07`.

---

## M07 — Visualizers, Animations & Edges

### Goal
At the end of these 2 hours, selecting a product, clicking a healthier alternative, or clicking Replay triggers custom `mug`/`glass` pour animations or `plate`/`bowl` slide-and-cap-scale animations, including the `isTea` **Theine** label + molecule note and `prefers-reduced-motion` support.

### Reads (Before Starting)
- `SPEC.md` (4.6 Visualizers & Keyframe Animations)
- `PHASE_LOG.md` (`M06`)

### Files (Max 4)
| File | New / Changed | Its One Job |
| --- | --- | --- |
| `public/css/animations.css` | new | CSS `@keyframes` for liquid stream pouring from above and rising inside `mug`/`glass` vessels, subtle RGBA surface highlight/depth shifts derived from `paletteColor`, dish slide-in + smooth proportional scaling for `plate`/`bowl` vessels, and `@media (prefers-reduced-motion: reduce)` instant-state overrides. |
| `public/js/visualizer.js` | new | Render SVG/CSS `mug`, `glass`, `plate`, or `bowl` inside the visualizer stage; apply `paletteColor` + automatic lighter/darker RGBA shading; scale food dishes proportionally up to a hard visual scale ceiling at $1000\text{ g}$ / $1000\text{ ml}$ so nothing overflows; retrigger animations cleanly on product change/swap/replay; and when `isTea: true`, switch **Caffeine** label $\rightarrow$ **Theine** with a clickable info popover explaining that theine and caffeine are the exact same molecule ($1,3,7$-trimethylxanthine), while tea's L-theanine and polyphenols create a calmer, slower-releasing effect. |
| `public/catalog.html` | changed | Link `css/animations.css`, add replay animation trigger button, and connect `visualizer.js` module. |
| `public/js/catalog.js` | changed | Call `renderVisualizer(product, currentGramsOrMl, { replay: true/false })` whenever the active product changes (`replay: true`) or the serving slider moves (`replay: false`, updates fill/scale smoothly without restarting the pour stream). |

### Behavior
- **Animation Retrigger Rule:** Selecting a new product, clicking a healthier alternative, or pressing the Replay button removes and re-applies the animation class (`void el.offsetWidth`) so the pour or slide-in replays cleanly from `0%`. Adjusting the serving slider updates the fill level / dish scale smoothly in real time without re-triggering the initial pour stream.
- **Visual Scale Ceiling:** At $1000\text{ g}$ ($1\text{ kg}$) or $1000\text{ ml}$ ($1\text{ L}$), the vessel/food reaches its maximum visual scale (`scale(1.25)` / `100%` vessel height) and never clips outside its stage container on `375px` screens.
- **Reduced Motion:** When `prefers-reduced-motion: reduce` is active in the OS/browser, elements jump immediately to their final fill height and scale without motion.

### AI Budget
- Chat requests: max 5 (SVG vessel geometry for `mug`/`glass`/`plate`/`bowl`, RGBA shade helper, and `@keyframes` pour CSS).

### Test Plan
- [ ] Manual: Select Coca-Cola Classic (`glass`) $\rightarrow$ dark cola pours from above and fills glass; change serving to `1000 ml` $\rightarrow$ fill rises to top without overflowing.
- [ ] Manual: Select Matcha Latte (`isTea: true`, `mug`) $\rightarrow$ liquid pours into mug and label switches from **Caffeine** to **Theine** with clickable $1,3,7$-trimethylxanthine + L-theanine explanation.
- [ ] Manual: Select Polish Żurek (`bowl`) and Cheeseburger (`plate`) $\rightarrow$ dish slides in and scales proportionally up to $1000\text{ g}$ ceiling.
- [ ] Manual: Enable "Emulate CSS media feature `prefers-reduced-motion: reduce`" in DevTools; confirm animations snap immediately to final state.

### Definition of Done
- [ ] All 4 vessel types (`mug`, `glass`, `plate`, `bowl`) animate and scale cleanly at `375px` and `1280px`.
- [ ] Every file across the entire repository is verified under 300 lines.
- [ ] `PHASE_LOG.md` entry written and committed as `M07: add vessel visualizers, keyframe animations, and Theine info rule`.

### Out of scope (This Milestone)
- Final QA audit and `README.md` documentation $\rightarrow$ `M08`.

---

## M08 — Demo & Final Polish

### Goal
At the end of these 2 hours, every file passes the `<300` line rule, all mobile (`375px`) tap targets and keyboard/modal accessibility rules are verified, error fallback routing is tested, `README.md` is complete, and the live Vercel deployment passes a 3-minute end-to-end walkthrough.

### Reads (Before Starting)
- `SPEC.md` (entire specification)
- `PHASE_LOG.md` (`M01`–`M07`)

### Files (Max 4)
| File | New / Changed | Its One Job |
| --- | --- | --- |
| `README.md` | new | Project overview, Berry E-Reader design notes, folder structure, local static server instructions, Vercel deployment guide, and 3-minute reviewer demo script. |
| `PHASE_LOG.md` | changed | Final `M08` completion entry and summary of deviations/patches (if any). |
| *(Up to 2 existing files)* | changed | Reserved strictly for targeted bugfixes discovered during final QA audit. |

### Final QA Checklist (Run Before Sign-Off)
- [ ] **Line Count Audit:** Run `wc -l public/*.html public/css/*.css public/js/*.js` — confirm **zero** files exceed 300 lines.
- [ ] **Zero Runtime AI & Zero Secrets:** Confirm no API keys, `.env` secrets, or external AI endpoints exist anywhere in the repo.
- [ ] **Mobile (`375px`) & Tap Targets:** Inspect `index.html`, `mode.html`, `catalog.html`, and `error.html` at `375px`; verify all buttons, nav links, category pills, and inputs have $\ge 44\text{px}$ tap height/area.
- [ ] **Keyboard & Modal Accessibility:** Tab through every page; verify visible `:focus-visible` outlines and confirm `Escape` closes the General Bulletin modal, all 3 Metric `"More info"` modals, the `EN` language dropdown, and the Tea/Theine info note.
- [ ] **Error Handling:** Temporarily rename `products.json` locally and load `catalog.html`; confirm graceful catch and styled `error.html` fallback (restore `products.json` afterward).
- [ ] **Live Vercel Walkthrough:** Open production Vercel URL and execute the complete 3-minute user journey (Landing $\rightarrow$ Bulletin $\rightarrow$ Dark Mode + Larger Text $\rightarrow$ Mode Select + More Info $\rightarrow$ Catalog Search + Typo Test + Unit Conversion + Tea/Theine + Healthier Swap).

### AI Budget
- Chat requests: max 2 (final `README.md` clarity check).

### Definition of Done
- [ ] All QA checklist items pass on both local and live Vercel URLs.
- [ ] `README.md` and final `PHASE_LOG.md` committed as `M08: final QA audit, README, and live Vercel demo sign-off`.