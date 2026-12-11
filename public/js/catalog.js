import { getFoodScale, getSoupFillLevel, renderVisualizer } from "./visualizer.js";
import { getProducts } from "./data.js";
import { getTdeeProfile } from "./storage.js";
import {
  formatNumber,
  translate,
  translateCategory,
  translateProductName,
  translateServingLabel
} from "./locale.js";
const VALID_MODES = ["calories", "sugar", "caffeine"];
const UNIT_FACTORS = { ml: 1, "fl-oz": 29.5735, cups: 240, g: 1, oz: 28.3495 };
const productList = document.querySelector("#product-list");
const searchForm = document.querySelector(".catalog-search");
const searchInput = document.querySelector("#product-search");
const categoryFilters = document.querySelector("#category-filters");
const browseAllButton = document.querySelector("#browse-all");
const metricButtons = [...document.querySelectorAll("[data-mode]")];
const replayButton = document.querySelector("#replay-visualizer");
const theineInfoButton = document.querySelector("#theine-info");
const theinePopover = document.querySelector("#theine-popover");
const moreProductsDialog = document.querySelector("#more-products-dialog");
const moreProductList = document.querySelector("#more-product-list");
const moreProductsTitle = document.querySelector("#more-products-title");
const moreProductsCount = document.querySelector("#more-products-count");
const closeMoreProductsButton = moreProductsDialog.querySelector("[data-dialog-close]");
let products = [];
let activeCategory = "all";
let activeProductId = null;
let activeProduct = null;
let servingUnit = "ml";
let moreProductsTrigger = null;
let pendingProductSelection = null;
function normalize(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}
function editDistance(left, right) {
  const previous = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let row = 1; row <= left.length; row += 1) {
    let diagonal = previous[0];
    previous[0] = row;
    for (let column = 1; column <= right.length; column += 1) {
      const above = previous[column];
      const substitutionCost = left[row - 1] === right[column - 1] ? 0 : 1;
      previous[column] = Math.min(
        previous[column] + 1,
        previous[column - 1] + 1,
        diagonal + substitutionCost
      );
      diagonal = above;
    }
  }
  return previous[right.length];
}
function tokenMatches(queryToken, productToken) {
  if (productToken.includes(queryToken)) {
    return true;
  }
  let cursor = 0;
  for (const character of productToken) {
    if (character === queryToken[cursor]) {
      cursor += 1;
    }
    if (cursor === queryToken.length) {
      return true;
    }
  }
  const tolerance = Math.max(1, Math.floor(queryToken.length * 0.2));
  return editDistance(queryToken, productToken) <= tolerance;
}
function matchesSearch(product, query) {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) {
    return true;
  }
  const fields = [
    product.name,
    translateProductName(product),
    product.brand,
    product.category,
    translateCategory(product.category)
  ].map(normalize);
  if (fields.some((field) => field.includes(normalizedQuery))) {
    return true;
  }
  const compactQuery = normalizedQuery.replace(/\s/g, "");
  if (fields.some((field) => field.replace(/\s/g, "").includes(compactQuery))) {
    return true;
  }
  const queryTokens = normalizedQuery.split(" ");
  const productTokens = fields.flatMap((field) => field.split(" "));
  return queryTokens.every((queryToken) =>
    productTokens.some((productToken) => tokenMatches(queryToken, productToken))
  );
}
function setActiveMetric(mode) {
  const selectedMode = VALID_MODES.includes(mode) ? mode : "calories";
  const url = new URL(window.location.href);
  url.searchParams.set("mode", selectedMode);
  window.history.replaceState({}, "", url);
  metricButtons.forEach((button) => {
    const isActive = button.dataset.mode === selectedMode;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}
function updateCategoryButtons() {
  const categories = [...new Set(products.map((product) => product.category))].sort();
  if (categoryFilters.dataset.initialized !== "true") {
    const buttons = ["all", ...categories].map((category) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.category = category;
      button.textContent = category === "all" ? translate("All") : translateCategory(category);
      button.addEventListener("click", () => {
        activeCategory = category;
        updateCategoryButtons();
        renderProducts();
      });
      return button;
    });
    categoryFilters.replaceChildren(...buttons);
    categoryFilters.dataset.initialized = "true";
  }
  categoryFilters.querySelectorAll("[data-category]").forEach((button) => {
    const isActive = button.dataset.category === activeCategory;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}
function renderProducts() {
  const query = searchInput.value.slice(0, 100);
  let visibleProducts = products.filter((product) =>
    (activeCategory === "all" || product.category === activeCategory)
    && matchesSearch(product, query)
  );
  if (visibleProducts.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "empty-state";
    const face = document.createElement("p");
    face.className = "empty-face";
    face.textContent = ":( ";
    const message = document.createElement("p");
    message.textContent = translate("Sorry, we don't have that in our database.");
    emptyItem.append(face, message);
    productList.replaceChildren(emptyItem);
    return;
  }
  const activeIndex = visibleProducts.findIndex((product) => product.id === activeProductId);
  if (activeIndex > 0) {
    visibleProducts = [visibleProducts[activeIndex], ...visibleProducts.slice(0, activeIndex), ...visibleProducts.slice(activeIndex + 1)];
  }
  const inlineProducts = visibleProducts.slice(0, 5);
  const items = inlineProducts.map((product) => {
    const item = document.createElement("li");
    item.append(createProductButton(product));
    return item;
  });
  if (visibleProducts.length > inlineProducts.length) {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "show-more-button";
    button.textContent = translate("Show more results ({count})", {
      count: visibleProducts.length - inlineProducts.length
    });
    button.addEventListener("click", (event) => openMoreProducts(visibleProducts.slice(5), event.currentTarget));
    item.append(button);
    items.push(item);
  }
  productList.replaceChildren(...items);
}
function createProductButton(product) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "product-option";
  button.dataset.productId = product.id;
  button.style.setProperty("--product-color", product.paletteColor);
  button.setAttribute("aria-pressed", String(product.id === activeProductId));
  const name = document.createElement("span");
  name.className = "product-option-name";
  name.textContent = translateProductName(product);
  const category = document.createElement("span");
  category.className = "product-option-category";
  category.textContent = translateCategory(product.category);
  button.append(name, category);
  button.addEventListener("click", () => requestProductSelection(product));
  return button;
}
function openMoreProducts(additionalProducts, trigger) {
  if (!additionalProducts.length || moreProductsDialog.open) return;
  moreProductsTrigger = trigger;
  moreProductsTitle.textContent = translate("More matching products");
  moreProductsCount.textContent = translate("{count} additional matching products.", {
    count: additionalProducts.length
  });
  moreProductList.replaceChildren(...additionalProducts.map((product) => {
    const item = document.createElement("li");
    item.append(createProductButton(product));
    return item;
  }));
  moreProductsDialog.showModal();
  moreProductsTitle.focus();
}
function requestProductSelection(product) {
  if (moreProductsDialog.open) {
    pendingProductSelection = product;
    moreProductsDialog.close("selection");
    queueMicrotask(() => {
      const selectedProduct = pendingProductSelection;
      pendingProductSelection = null;
      if (!moreProductsDialog.open && selectedProduct) selectProduct(selectedProduct);
    });
    return;
  }
  selectProduct(product);
}
function resetCatalog() {
  searchInput.value = "";
  activeCategory = "all";
  updateCategoryButtons();
  renderProducts();
}
function servingFactor(unit, product = activeProduct) {
  if (UNIT_FACTORS[unit]) return UNIT_FACTORS[unit];
  if (unit === "teaspoon") return product?.density.gramsPerTeaspoon ?? 5;
  if (unit === "tablespoon") return product?.density.gramsPerTablespoon ?? 15;
  return 1;
}
function isLiquid(product) {
  return product.defaultServing.unit === "ml";
}
function unitOptions(product) {
  return isLiquid(product)
    ? ["ml", "fl-oz", "cups", "teaspoon", "tablespoon"]
    : ["g", "oz", "teaspoon", "tablespoon"];
}
function servingAmount() {
  return Number(document.querySelector("#serving-amount").value) || 0;
}
function clampAmount(value) {
  const maximum = Math.floor(100000 / servingFactor(servingUnit)) / 100;
  const rounded = Math.round(Math.max(0, Math.min(value, maximum)) * 100) / 100;
  return rounded;
}
function closeTheinePopover(returnFocus = false) {
  theinePopover.hidden = true;
  theineInfoButton.setAttribute("aria-expanded", "false");
  if (returnFocus && !theineInfoButton.hidden) theineInfoButton.focus();
}
function updateImpact() {
  const baseAmount = servingAmount() * servingFactor(servingUnit);
  const mode = new URLSearchParams(window.location.search).get("mode") || "calories";
  theineInfoButton.hidden = !(activeProduct?.isTea && mode === "caffeine");
  if (theineInfoButton.hidden) closeTheinePopover();
  const metricField = { calories: "kcal", sugar: "sugar_g", caffeine: "caffeine_mg" }[mode];
  const value = activeProduct.per100[metricField];
  const impact = document.querySelector("#impact-value");
  if (value === null || value === undefined || !Number.isFinite(value)) {
    impact.textContent = translate("Uh, oh! This information is missing.");
    return;
  }
  const total = value * baseAmount / 100;
  if (mode === "sugar") {
    impact.textContent = translate("{value} sugar cubes ({grams} g)", {
      value: formatNumber(total / 4, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
      grams: formatNumber(total, { minimumFractionDigits: 1, maximumFractionDigits: 1 })
    });
  } else if (mode === "calories") {
    const profile = getTdeeProfile();
    const target = profile ? profile.tdee + profile.goalAdjustment : null;
    if (target && Number.isFinite(target) && target > 0) {
      const percentage = total / target * 100;
      impact.textContent = translate("{value} kcal ({percentage}% of your {target} kcal/day target)", {
        value: formatNumber(total, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
        percentage: formatNumber(percentage, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
        target: formatNumber(target, { maximumFractionDigits: 0 })
      });
    } else {
      impact.textContent = `${formatNumber(total, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} kcal (${translate("Create a TDEE estimate to compare it with your daily target")})`;
    }
  } else {
    const note = total === 0 ? "No stimulant effect at this amount."
      : total <= 100 ? "May provide mild alertness and focus."
        : total <= 250 ? "May noticeably increase energy and reaction speed."
          : total <= 400 ? "Approaching the common adult daily reference limit."
            : "Exceeds the common adult daily reference; jitters or sleep disruption may occur.";
    const label = translate(activeProduct.isTea ? "Theine" : "Caffeine");
    impact.textContent = translate("{label}: {amount} mg ({percentage}% of a 400 mg daily reference). {note}", {
      label,
      amount: formatNumber(total, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
      percentage: formatNumber(total / 4, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
      note: translate(note)
    });
  }

  const macroBase = baseAmount / 100;
  const protein = activeProduct.per100.protein_g * macroBase;
  const carbs = activeProduct.per100.carbs_g * macroBase;
  const fat = activeProduct.per100.fat_g * macroBase;
  impact.textContent += ` ${translate("Protein {protein} g · Carbs {carbs} g · Fat {fat} g per serving.", {
    protein: formatNumber(protein, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
    carbs: formatNumber(carbs, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
    fat: formatNumber(fat, { minimumFractionDigits: 1, maximumFractionDigits: 1 })
  })}`;

  const callout = document.querySelector("#catalog-tdee-status");
  const profile = getTdeeProfile();
  if (profile) {
    const target = profile.tdee + profile.goalAdjustment;
    const equation = profile.equation === "mifflin" ? "Mifflin-St Jeor"
      : profile.equation === "harris" ? "Revised Harris-Benedict"
        : profile.equation === "katch" ? "Katch-McArdle" : "Average of available formulas";
    callout.textContent = translate("Saved target: {target} kcal/day ({equation}).", {
      target: formatNumber(target, { maximumFractionDigits: 0 }),
      equation: translate(equation)
    });
  } else {
    callout.textContent = translate("Create an adult TDEE estimate to compare calories with your own daily target.");
  }
}
function updateServingControls(amount = servingAmount()) {
  const input = document.querySelector("#serving-amount"), slider = document.querySelector("#serving-slider");
  const maximum = Math.floor(100000 / servingFactor(servingUnit)) / 100;
  input.max = slider.max = String(maximum);
  input.value = slider.value = String(clampAmount(amount));
  document.querySelector("#serving-unit").value = servingUnit;
  updateImpact();

  if (activeProduct) {
    const baseAmount = servingAmount() * servingFactor(servingUnit);
    const fillLevel = Math.min(Math.max(baseAmount / 1000, 0), 1);

    const liquid = document.querySelector("#visualizer-stage .liquid-fill");
    const soupFill = document.querySelector("#visualizer-stage .food-liquid-fill");
    const food = document.querySelector("#visualizer-stage .dish-visualizer");

    if (liquid) {
        liquid.style.setProperty("--fill-level", String(fillLevel));
    }
    if (soupFill) {
      soupFill.style.setProperty("--fill-level", String(getSoupFillLevel(activeProduct, baseAmount)));
    }
    if (food) {
      food.style.setProperty("--serving-scale", String(getFoodScale(activeProduct, baseAmount)));
    }
}
}
function renderSwaps(product) {
  const swaps = document.querySelector("#healthier-swaps");
  if (product.isHealthyChoice) {
    const badge = document.createElement("strong");
    badge.textContent = translate("Good choice! A balanced pattern matters more than any single item.");
    swaps.replaceChildren(badge);
    return;
  }
  const buttons = product.alternatives.map((id) => products.find((candidate) => candidate.id === id))
    .filter(Boolean).map((alternative) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = translateProductName(alternative);
      button.addEventListener("click", () => selectProduct(alternative));
      return button;
    });
  const message = document.createElement("p");
  message.textContent = translate(buttons.length ? "Try a different option:" : "No alternatives listed.");
  swaps.replaceChildren(message, ...buttons);
}
function updateMetricAvailability(product) {
  const caffeineButton = metricButtons.find((button) => button.dataset.mode === "caffeine");
  const hasCaffeine = product.modes.includes("caffeine");
  caffeineButton.hidden = !hasCaffeine;
  if (!hasCaffeine && new URLSearchParams(window.location.search).get("mode") === "caffeine") {
    setActiveMetric(product.modes.includes("calories") ? "calories" : "sugar");
  }
}
function replayVisualizer() {
  if (!activeProduct) return;
  const baseAmount = servingAmount() * servingFactor(servingUnit);
  renderVisualizer(activeProduct, baseAmount, { replay: true });
}
function selectProduct(product, focusVisualizer = true) {
  activeProduct = product;
  activeProductId = product.id;
  replayButton.disabled = false;
  closeTheinePopover();
  renderProducts();
  const unitSelect = document.querySelector("#serving-unit");
  const options = unitOptions(product);
  unitSelect.replaceChildren(...options.map((unit) => {
    const option = document.createElement("option");
    option.value = unit;
    option.textContent = translate(unit === "fl-oz" ? "fl. oz." : unit);
    return option;
  }));
  servingUnit = product.defaultServing.unit;
  document.querySelector("#serving-heading").textContent = translate("Serving size: {label}", {
    label: translateServingLabel(product.defaultServing.label)
  });
  updateMetricAvailability(product);
  updateServingControls(product.defaultServing.amount);
  if (focusVisualizer) {
    const stage = document.querySelector("#visualizer-stage");
    stage.focus({ preventScroll: true });
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    stage.scrollIntoView({ behavior, block: "center" });
  }
  const baseAmount = servingAmount() * servingFactor(servingUnit);
  renderVisualizer(product, baseAmount, { replay: true });
  renderSwaps(product);
}
function changeServingUnit(nextUnit) {
  const baseAmount = servingAmount() * servingFactor(servingUnit);
  servingUnit = nextUnit;
  updateServingControls(baseAmount / servingFactor(servingUnit));
}
async function initializeCatalog() {
  try {
    products = await getProducts();
  } catch (error) {
    console.error("Catalog initialization failed.", error);
    window.location.assign("error.html");
    return;
  }
  const requestedMode = new URLSearchParams(window.location.search).get("mode");
  setActiveMetric(requestedMode);
  metricButtons.forEach((button) => {
    button.addEventListener("click", () => setActiveMetric(button.dataset.mode));
  });
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    renderProducts();
  });
  searchInput.addEventListener("input", renderProducts);
  browseAllButton.addEventListener("click", resetCatalog);
  replayButton.addEventListener("click", replayVisualizer);
  theineInfoButton.addEventListener("click", () => {
    const opening = theinePopover.hidden;
    theinePopover.hidden = !opening;
    theineInfoButton.setAttribute("aria-expanded", String(opening));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !theinePopover.hidden) closeTheinePopover(true);
  });
  document.querySelector("#serving-amount").addEventListener("input", (event) => {
    if (event.target.value !== "") updateServingControls(Number(event.target.value));
  });
  document.querySelector("#serving-slider").addEventListener("input", (event) => {
    updateServingControls(Number(event.target.value));
  });
  document.querySelector("#serving-unit").addEventListener("change", (event) => {
    changeServingUnit(event.target.value);
  });
  metricButtons.forEach((button) => button.addEventListener("click", updateImpact));
  closeMoreProductsButton.addEventListener("click", () => {
    moreProductsDialog.close();
    queueMicrotask(() => moreProductsTrigger?.focus());
  });
  moreProductsDialog.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    moreProductsDialog.close();
    queueMicrotask(() => moreProductsTrigger?.focus());
  });
  moreProductsDialog.addEventListener("cancel", () => {
    queueMicrotask(() => {
      if (!moreProductsDialog.open) moreProductsTrigger?.focus();
    });
  });
  updateCategoryButtons();
  renderProducts();
  selectProduct(products[0], false);
}
initializeCatalog();
