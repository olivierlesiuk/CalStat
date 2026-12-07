import { getProducts } from "./data.js";

const VALID_MODES = ["calories", "sugar", "caffeine"];
const productList = document.querySelector("#product-list");
const searchForm = document.querySelector(".catalog-search");
const searchInput = document.querySelector("#product-search");
const categoryFilters = document.querySelector("#category-filters");
const browseAllButton = document.querySelector("#browse-all");
const metricButtons = [...document.querySelectorAll("[data-mode]")];
let products = [];
let activeCategory = "all";
let activeProductId = null;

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

  const fields = [product.name, product.brand, product.category].map(normalize);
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
      button.textContent = category === "all" ? "All" : category;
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
  const query = searchInput.value;
  const visibleProducts = products.filter((product) =>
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
    message.textContent = "Sorry, we don't have that in our database.";
    emptyItem.append(face, message);
    productList.replaceChildren(emptyItem);
    return;
  }

  const items = visibleProducts.map((product) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "product-option";
    button.setAttribute("aria-pressed", String(product.id === activeProductId));

    const name = document.createElement("span");
    name.className = "product-option-name";
    name.textContent = product.name;
    const category = document.createElement("span");
    category.className = "product-option-category";
    category.textContent = product.category;
    button.append(name, category);
    button.addEventListener("click", () => {
      activeProductId = product.id;
      productList.querySelectorAll(".product-option").forEach((option) => {
        option.setAttribute("aria-pressed", String(option === button));
      });
    });
    item.append(button);
    return item;
  });

  productList.replaceChildren(...items);
}

function resetCatalog() {
  searchInput.value = "";
  activeCategory = "all";
  updateCategoryButtons();
  renderProducts();
}

async function initializeCatalog() {
  try {
    products = await getProducts();
  } catch {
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

  updateCategoryButtons();
  renderProducts();
}

initializeCatalog();
