# CalStat

CalStat is a static, browser-only nutrition explorer. It helps people compare calories, sugar, and caffeine in familiar food and drink portions, and offers an educational adult TDEE estimate. The site has English, Polish, Spanish, and German page sets. It does not have an application server, account system, runtime AI, or third-party API dependency.

## Status and visual direction

The local M09 makeover and final acceptance pass are complete. The homepage is an editorial, long-scroll sequence with locale-aware in-page links; the catalog and TDEE calculator remain separate tools. The redesign keeps CalStat's existing light/dark palette and makes the experience more spacious, with a large hero, grouped content cards, native dialogs, and restrained one-time motion. The Dappled Studios site was a visual reference only: its branding, copy, fonts, and artwork are not used.

Some visual and data content remains intentionally replaceable:

- The avocado SVG is used as the brand mark and as the motif in a CSS-built hero illustration. It is not a custom landscape scene; replace the artwork in `public/assets/avocado-with-a-smile-svgrepo-com.svg` and adjust `.home-art` / `.home-tdee-art` if commissioned imagery becomes available.
- The catalog food visualizer uses Twemoji SVGs where the library has a suitable food icon and original product-specific SVGs for the remaining items. Soups and ramen use a portion-scaled bowl fill. All artwork is in `public/assets/food-icons/`; Twemoji graphics are licensed under CC BY 4.0, with credits in the bundled attribution file.
- The catalog's initial vessel and product-list placeholders are replaced after the catalog module initializes. They are interface fallbacks, not content records.
- `public/assets/data/products.json` contains 100 records. Nutrition values are educational estimates, not clinical measurements or guarantees about current packaging. `context/nutrition-sources.md` identifies referenced additions and explicitly notes that the first 50 records were not independently re-audited against product-specific labels in M09. Verify current market, recipe, and package labels before presenting the data as exact.
- A production hostname has not been selected. There is no `public/sitemap.xml` yet; absolute sitemap URLs and deployed canonical/404 checks are release tasks.

## Runtime and page flow

The static site is served from `public/`. A page loads its stylesheet and JavaScript modules directly; `nav.js` mounts the shared navigation and applies the saved preferences and locale. Page-specific modules then initialize the catalog, metric bulletins, or TDEE calculator. The catalog and bulletin data are fetched from local JSON files at runtime, validated, and rendered in the browser.

The usual flow is:

1. The homepage introduces three nutrition metrics, explains the product/portion workflow, and links to TDEE.
2. The metrics page links to the catalog with a `mode` query (`calories`, `sugar`, or `caffeine`).
3. The catalog loads and validates the product records, selects an initial product, and updates the serving controls, impact text, swaps, and visualizer as the user interacts.
4. The TDEE page validates an adult profile, calculates one or more estimates, and saves a validated profile in `localStorage`. The catalog reads that profile to show the selected daily target and calorie percentage.

All calculations and state are client-side. JSON is static content, not a live synchronization layer.

## Repository map

```text
.
├── README.md
├── SPEC.md                         # Product requirements and data contracts
├── PHASE_LOG.md                    # Milestone history and verification checkpoints
├── vercel.json                     # Publish public/ as static output
├── .gitignore                      # Empty repository-level ignore file
├── avocado-with-a-smile-svgrepo-com.svg  # Source copy of the mark
├── .vscode/
│   └── settings.json               # Optional Live Server root: /public
├── context/
│   ├── milestones.md               # Historical milestone plans
│   ├── nutrition-sources.md        # Nutrition references and uncertainty notes
│   └── Tutor mode.md               # Project workflow notes; not loaded by the app
└── public/
    ├── index.html                  # English long-scroll homepage
    ├── mode.html                   # Metric picker and metric bulletin dialog
    ├── catalog.html                # Search, serving controls, visualizer, swaps
    ├── tdee.html                   # Adult TDEE form and education dialogs
    ├── error.html                  # Localized-runtime fallback destination
    ├── 404.html                    # Static-host not-found page
    ├── robots.txt                  # Allows crawling; no sitemap URL yet
    ├── assets/
    │   ├── avocado-with-a-smile-svgrepo-com.svg
    │   ├── food-icons/             # Twemoji and original product-specific SVGs plus attribution
    │   └── data/
    │       ├── products.json       # 100 validated catalog products
    │       └── bulletin.json       # Six educational bulletin sections
    ├── css/
    │   ├── theme.css               # Shared tokens, shell, pages, dialogs, TDEE
    │   ├── catalog.css             # Catalog layout and product controls
    │   └── animations.css          # Liquid, vessel, and food visualizer styling
    ├── js/
    │   ├── nav.js                  # Shared navigation, preferences, reset action
    │   ├── locale.js               # Locale routing, translation, SEO metadata
    │   ├── locale-data.js          # EN/PL/ES/DE copy and page metadata
    │   ├── storage.js              # Preference and TDEE profile storage contracts
    │   ├── data.js                 # JSON loading and data validation
    │   ├── mode-select.js           # Metric bulletin behavior
    │   ├── catalog.js              # Search, serving math, impact, and dialog logic
    │   ├── visualizer.js            # DOM-based vessel and serving visuals
    │   ├── tdee.js                  # Form state, validation, results, and bulletins
    │   ├── tdee-math.js             # Pure TDEE formula calculations
    │   └── motion.js                # Progressive one-time page entrances
    ├── pl/                          # Polish copies of index/mode/catalog/tdee/error
    ├── es/                          # Spanish copies of index/mode/catalog/tdee/error
    └── de/                          # German copies of index/mode/catalog/tdee/error
```

The English routes live at the `public/` root. The other language folders contain static copies of the five application pages. All route variants reuse the root `/css`, `/js`, and `/assets` resources. The root `404.html` is the static host fallback; `error.html` is the in-app destination for data-load failures and unknown client routes.

### HTML entry points

| Page | Responsibility |
|---|---|
| `public/index.html` | Five-section discovery page: hero, metric cards, how-it-works steps, TDEE introduction, and final CTA. Contains the general bulletin dialog and its inline module. |
| `public/mode.html` | Three metric cards and the calories/sugar/caffeine bulletin dialog. |
| `public/catalog.html` | Search/filter shell, TDEE callout, product result list, visualizer stage, serving controls, impact, alternatives, and Show More dialog. |
| `public/tdee.html` | Adult inputs, equation choices, goal controls, macro choices, and TDEE/body-fat bulletin dialog. |
| `public/error.html` | Styled in-app error/fallback page. Locale runtime sets its metadata to `noindex, nofollow`. |
| `public/404.html` | Static-host not-found page, already marked `noindex, nofollow`. |

The direct page sets are:

| Locale | Static routes |
|---|---|
| English (`en`) | `/index.html`, `/mode.html`, `/catalog.html`, `/tdee.html`, `/error.html` |
| Polish (`pl`) | `/pl/index.html`, `/pl/mode.html`, `/pl/catalog.html`, `/pl/tdee.html`, `/pl/error.html` |
| Spanish (`es`) | `/es/index.html`, `/es/mode.html`, `/es/catalog.html`, `/es/tdee.html`, `/es/error.html` |
| German (`de`) | `/de/index.html`, `/de/mode.html`, `/de/catalog.html`, `/de/tdee.html`, `/de/error.html` |

## JavaScript architecture and state

### Shared navigation and locale

- `nav.js` creates the shared navigation in `[data-site-nav]`, adds the brand mark, and chooses homepage section anchors or links to Metrics/Catalog/TDEE depending on the current page.
- Theme and text-size toggles write `calstat_theme` and `calstat_text_scale` to `localStorage`; the UI applies `data-theme` and `data-scale` to `<html>`. The language selector supports `en`, `pl`, `es`, and `de`, preserves query/hash, and stores `calstat_language`.
- The footer reset button clears only the saved TDEE profile. A `sessionStorage` reset marker prevents the TDEE page's `pagehide` handler from immediately saving the stale form again.
- `locale.js` resolves the locale from the URL first, then the saved preference; translates text nodes and accessible attributes; rewrites known internal page links; and sets the document language, title, description, canonical, reciprocal `hreflang`, `x-default`, and `WebPage` JSON-LD. Error routes are noindex and do not receive page schema.
- Locale routing is constrained to known page filenames. A saved-language redirect is allowed for the root and known root-level page routes; it does not turn arbitrary unknown paths into successful pages.
- `locale-data.js` stores source-string translations and per-locale page metadata. Translation uses the source English string as the key; if a key is missing, the UI falls back to the source string. Keep copy changes synchronized across all four columns.

### Catalog data, search, and serving state

`data.js` loads `./assets/data/products.json` and `./assets/data/bulletin.json` with `fetch`. It reports failed requests, non-success HTTP responses, invalid JSON, and contract violations as `DataError`s. Product records are checked for exact required keys, valid categories/modes/vessels, colors, finite non-negative nutrients, serving and density values, and macro/sugar consistency. `validateCatalogIntegrity()` additionally checks unique IDs, full category coverage, alternative references, tea flags, plausible spoon densities, and healthy-choice coverage. The app requires at least 100 products.

After loading, `catalog.js` owns the in-page catalog state:

- `mode` is read from the URL and synchronized with the metric buttons.
- Search is capped at 100 characters, normalized for accents/case/punctuation, and matches names, brands, categories, substrings, subsequences, and small typos. Product text is inserted with `textContent`, not HTML interpolation.
- Category buttons are derived from the loaded records. At most five product buttons are rendered inline; remaining matches are in the native Show More dialog. The selected product is moved to the first result.
- Selecting a product sets the active product, changes available serving units, updates the selected metric, TDEE callout, macros and healthier swaps, then focuses and scrolls the visualizer into view.
- Unit factors cover `ml`, `g`, `fl-oz`, `oz`, `cups`, teaspoons, and tablespoons. Spoon conversions use the product's density. The base quantity is clamped to 1000 g/ml; zero portions remain zero. Calories, sugar cubes (4 g per cube), caffeine/theine, and per-serving macros scale from per-100 values.
- Caffeine impact copy changes at 100, 250, and 400 mg; 400 mg is described as a common adult reference, not a target.
- A tea product in caffeine mode exposes the accessible Theine note. Products with no caffeine mode hide that metric.

### Visualizer and replay lifecycle

`visualizer.js` builds the vessel from DOM elements: `mug`/`glass` use a clipped liquid fill; `plate`/`bowl` use a food shape scaled to the serving. The vessel is exposed as an image with a translated accessible name. The existing replay button node is preserved while the visual content is replaced, so its click handler and focus remain intact.

The 44×44px Replay button is anchored at the stage's lower-right corner. Product selection and the Replay button call `renderVisualizer(..., { replay: true })`. A newly rendered entrance waits for the stage to enter the viewport (`IntersectionObserver`, threshold `0.15`); if that API is unavailable, the effect starts immediately. Serving edits update the fill/scale without replaying the entrance. Zero-volume drinks do not create a pour stream; food scale is bounded. Unsupported vessel types produce an explicit fallback and disable replay.

`motion.js`, loaded progressively by `nav.js`, adds one-time entrances to visible page sections. It does not hide content before loading. Page entrances are observed at a `0.12` visibility threshold and staggered by 70ms per target, capped at 280ms; there is no continuous ambient animation. The visualizer independently respects `prefers-reduced-motion`; the CSS also removes page/dialog entrances, smooth scrolling, pour/rise transitions, and dish entrance effects when reduced motion is requested.

### TDEE calculator, persistence, and catalog integration

`tdee-math.js` is the pure calculation layer, also reused by `storage.js` when validating a saved profile:

- Mifflin-St Jeor: `10 × kg + 6.25 × cm − 5 × age`, then `+5` for the male equation or `−161` for the female equation.
- Revised Harris-Benedict: male `88.362 + 13.397 × kg + 4.799 × cm − 5.677 × age`; female `447.593 + 9.247 × kg + 3.098 × cm − 4.33 × age`.
- Katch-McArdle uses lean mass: `370 + 21.6 × kg × (1 − bodyFat / 100)` and is available only when body fat is supplied.
- Each resting estimate is multiplied by an activity factor: `1.2`, `1.375`, `1.55`, `1.725`, or `1.9`. The average is the rounded average of the available, rounded equation results.

`tdee.js` reads the form, validates inputs, displays errors in a `role="alert"` region, calculates results, and enables the goal and macro controls only after a valid estimate. Bounds are age 18–120 (integer), weight 25–300 kg, height 120–230 cm, and optional body fat 5–50% in five-point increments. Advanced formula selection is opt-in. The daily adjustment range is −750 to +750 kcal in 50-kcal steps; its lower bound is tightened so the chosen goal cannot fall below 50 kcal/day. Macro splits are balanced (25/45/30), higher protein (30/40/30), and higher carbohydrate (20/55/25), shown as grams per day. Protein and carbohydrate grams are `kcal × percentage / 4`; fat grams use `/ 9`.

The TDEE input panel is the left column on wider screens; the estimate/equation panel sits beside it, and the goal panel spans below both. At 700px and narrower the panels stack; at 420px and narrower the input grid changes to two columns. This is a layout change only—the calculation/state contracts are shared.

`storage.js` accepts only profiles with the required fields, known equation/activity/macro values, finite in-range values, a matching recomputed TDEE, and a valid equation/advanced/body-fat combination. `tdee.js` restores a valid profile on load and saves after calculation, goal/formula/macro changes, visibility changes, and `pagehide`. The catalog reads the same validated profile; it does not substitute a generic 2,000-kcal target when none exists.

### Dialogs and failure states

The general, metric, TDEE, and extra-products popups use native `<dialog>` elements. Their scripts populate content asynchronously, focus the close button or dialog heading, support Escape/close controls, and return focus to the trigger. Product selection closes the extra-results dialog before selecting and scrolling to the product. The tea disclosure is a small non-modal disclosure with `aria-expanded` and Escape focus return.

If catalog JSON loading or validation fails, `catalog.js` logs the error and navigates to `error.html`; bulletin failures show a localized unavailable message inside the dialog. No user-provided search string is treated as markup.

## Verification status

The final local browser pass covered 21 static HTML routes (the four locale sets plus the root `404.html`) at 360, 375, 768, and 1280px: 84 route/viewport combinations. It found no page-wide horizontal overflow, failed CSS/JS/SVG/JSON request, uncaught runtime/console error, missing `main`/`h1`, missing `alt`, or visible target below 44px. Additional checks covered invalid adult TDEE inputs and stored-profile mutations, catalog schema mutations, hostile search text, 1000 ml clamping, all 95 extra-result entries, keyboard Escape/focus return, and reduced motion. The outcomes and follow-up items are recorded in `PHASE_LOG.md`.

## CSS, layout, and accessibility

`theme.css` is the shared visual foundation. Its light palette uses page/surface neutrals with emerald, jade, brown, and sun accents; `data-theme="dark"` switches to dark greys and adjusted readable accents. `--font-body` and `--font-display` use system font stacks; the project does not load Dappled's custom fonts. Text scaling sets the root font size to 115%.

The shared palette tokens are reused across pages rather than duplicated in component styles:

| Token | Light | Dark |
|---|---|---|
| `--page` | `#f7f8f2` | `#202622` |
| `--surface` / `--surface-muted` | `#fffef9` / `#edf1e9` | `#2a322d` / `#363e38` |
| `--ink` / `--muted` | `#26332c` / `#5d6a60` | `#f0f0e5` / `#b9c4ba` |
| `--line` | `#d4dfd5` | `#4e5e52` |
| `--accent` / `--accent-ink` | `#26734f` / `#ffffff` | `#9bc9a9` / `#1c2921` |
| `--focus` | `#85532d` | `#edca75` |
| `--jade` / `--brown` / `--sun` | `#9abfa6` / `#75543c` / `#e8c85b` | `#668d74` / `#bc987a` / `#d7bc65` |
| `--shadow` | `0 18px 56px rgb(38 51 44 / 18%)` | `0 18px 56px rgb(0 0 0 / 42%)` |
| `--font-body` / `--font-display` | Trebuchet/Avenir stack / Georgia stack | Same stacks |

These color, shadow, and font tokens were retained rather than replaced in the M09 makeover. M09 added the shared `--motion-duration-*` tokens below, plus `--motion-ease-standard` and `--motion-ease-out`; the final QA fix did not add tokens. `--motion-ease-pour` predates M09 and was retained from the earlier visualizer work:

| Token | Duration/value | Main use |
|---|---:|---|
| `--motion-duration-fast` | `160ms` | Small interaction/backdrop transitions |
| `--motion-duration-enter` | `620ms` | Page and dialog entrances |
| `--motion-duration-pour` | `700ms` | Pour stream |
| `--motion-duration-fill` | `700ms` | Liquid rise |
| `--motion-duration-settle` | `450ms` | Food/dish entrance |
| `--motion-duration-liquid` | `250ms` | Serving-driven fill change |
| `--motion-ease-standard` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | General interaction timing |
| `--motion-ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Page/dialog/food settle |
| `--motion-ease-pour` | `ease-out` | Pour and liquid rise |

`catalog.css` contains the catalog workspace, product list, serving panels, swaps, result dialog, and replay button. `animations.css` draws mugs, glasses, plates, bowls, liquid, and food with CSS/DOM rather than a rendering library. At tablet widths the homepage metric/step grids use two columns; at 700px the main catalog/TDEE columns stack; at 420px the catalog search and TDEE form compact further. The mobile navigation can scroll horizontally without forcing page-wide horizontal overflow.

The visualizer uses instance-level custom properties rather than adding product-specific root tokens: `--liquid-color` comes from `paletteColor`, `--fill-level` tracks the 0–1 drink fill, `--serving-scale` tracks food serving size, and `--product-color` marks a product result.

Accessibility conventions include semantic `header`, `nav`, `main`, `section`, `aside`, `footer`, labelled form controls/regions, live status/result areas, native dialogs, `aria-pressed`/`aria-expanded`, decorative images with empty `alt`, and an accessible name on the visualizer image. Interactive controls and their radio-choice labels meet the 44px touch target; `:focus-visible` outlines links, buttons, inputs, selects, textareas, dialogs, and tabindex targets. The global `[hidden]` rule preserves hidden state even when a component has a display rule.

## JSON data contracts

### `products.json`

The top level is an array of 100 product records. Each record has exactly these keys:

```text
id, name, brand, category, modes, isTea, isHealthyChoice, vesselType,
paletteColor, description, defaultServing, density, per100, alternatives
```

`defaultServing` is `{ amount, unit, label }`, where unit is `g` or `ml`. `density` contains `gramsPerTeaspoon` and `gramsPerTablespoon`. `per100` contains `kcal`, `sugar_g`, `caffeine_mg`, `protein_g`, `carbs_g`, and `fat_g`; values are per 100 g/ml. `alternatives` is an array of other product IDs. Valid categories and the rest of the invariants are enforced by `public/js/data.js`; keep product identifiers stable because alternative links refer to them.

### `bulletin.json`

The top-level keys are `general`, `calories`, `sugar`, `caffeine`, `tdee`, and `bodyFat`. Every section has exactly a non-empty `title` and `body`. `getBulletin()` validates the structure and then localizes the text through `locale.js`/`locale-data.js`.

`vercel.json` is deployment configuration rather than app data: it sets `outputDirectory` to `public`. `public/robots.txt` allows crawling but does not yet point to a sitemap.

## Run locally

Serve the `public/` directory over HTTP; opening HTML directly with `file://` is not supported because the app uses ES modules and `fetch`.

From the repository root in PowerShell, with the Python launcher installed:

```powershell
py -m http.server 8765 --directory public
```

Then open `http://127.0.0.1:8765/`. Locale routes include `/pl/index.html`, `/es/catalog.html`, and `/de/tdee.html`. Alternatively, use the VS Code Live Server extension; `.vscode/settings.json` points its root to `/public`. No `npm install`, build command, or Node.js runtime is needed.

## Static deployment and release checks

Vercel publishes the configured `public/` directory as static output and uses `public/404.html` for missing routes. Import the repository into Vercel with the static/Other preset and keep the build command empty; the checked-in `vercel.json` already declares the output directory. Do not deploy until the release owner chooses a production domain.

Before release:

1. Set and verify the production hostname and HTTPS origin.
2. Generate `public/sitemap.xml` with absolute canonical URLs for the intended indexable locale routes, then add its absolute URL to `robots.txt`.
3. Check production canonical, reciprocal `hreflang`, titles/descriptions, localized route responses, and the actual HTTP 404 behavior.
4. Confirm the favicon and shared assets return successfully, and re-run the responsive and reduced-motion checks against the deployed origin.

## Maintenance checklist

- **Add or edit a product:** change `public/assets/data/products.json`; preserve exact keys, per-100 basis, unique IDs, valid alternatives, category/vessel values, palette format, plausible density, and macro bounds. Add source notes or clearly label estimates in `context/nutrition-sources.md`.
- **Change user-facing copy:** update the source string and all four locale columns in `public/js/locale-data.js`. Check text nodes, placeholders, accessible names, dialogs, and dynamic descriptions; an unmatched key falls back to English.
- **Add a page or route:** create its static files in all four locale sets, update `PAGE_FILES`/`PAGE_METADATA` and internal navigation in `locale.js`/`nav.js`, then verify canonical and `hreflang` behavior. Add it to the sitemap once the production host exists.
- **Change TDEE behavior:** keep UI/state in `tdee.js`, equations in `tdee-math.js`, persisted-profile rules in `storage.js`, and explanatory text in the bulletin/locale data synchronized.
- **Change motion:** keep timing/easing in the root tokens, preserve the replay button node, and test visible/off-screen/repeated replay, zero servings, serving edits, and `prefers-reduced-motion`.
- **Regression pass:** exercise EN/PL/ES/DE direct routes, dialogs/Escape/focus return, invalid TDEE inputs, no-match/hostile search, servings and swaps, localStorage restore/reset, and 360/375/768/1280px widths. Check there is no horizontal page overflow and no missing resource or browser error.
- **Update the record:** add implementation and verification results to `PHASE_LOG.md`; keep release-only blockers separate from local acceptance.
