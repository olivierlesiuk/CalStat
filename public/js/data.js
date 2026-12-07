const PRODUCT_URL = "./assets/data/products.json";
const BULLETIN_URL = "./assets/data/bulletin.json";
const VALID_MODES = ["calories", "sugar", "caffeine"];
const VALID_VESSELS = ["mug", "glass", "plate", "bowl"];
const REQUIRED_PRODUCT_FIELDS = [
  "id",
  "name",
  "brand",
  "category",
  "modes",
  "isTea",
  "isHealthyChoice",
  "vesselType",
  "paletteColor",
  "description",
  "defaultServing",
  "density",
  "per100",
  "alternatives"
];
const METRIC_FIELDS = ["kcal", "sugar_g", "caffeine_mg"];
const MISSING_VALUE = "Uh, oh! This information is missing.";

function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isFiniteNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}

function createDataError(resource, message, cause) {
  const error = new Error(`${resource}: ${message}`);
  error.name = "DataError";
  error.code = "DATA_LOAD_FAILED";
  error.resource = resource;
  if (cause !== undefined) {
    error.cause = cause;
  }
  return error;
}

async function fetchJson(url, resource) {
  let response;
  try {
    response = await fetch(url, { cache: "no-store" });
  } catch (cause) {
    throw createDataError(resource, "request failed", cause);
  }

  if (!response.ok) {
    const error = createDataError(resource, `request returned HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }

  try {
    return await response.json();
  } catch (cause) {
    throw createDataError(resource, "response was not valid JSON", cause);
  }
}

function isValidProduct(product) {
  if (!isRecord(product)) {
    return false;
  }

  if (REQUIRED_PRODUCT_FIELDS.some((field) => !(field in product))) {
    return false;
  }

  if (!["id", "name", "brand", "category", "paletteColor", "description"]
    .every((field) => isNonEmptyString(product[field]))) {
    return false;
  }

  if (typeof product.isTea !== "boolean" || typeof product.isHealthyChoice !== "boolean") {
    return false;
  }

  if (!VALID_VESSELS.includes(product.vesselType)
    || !Array.isArray(product.modes)
    || product.modes.some((mode) => !VALID_MODES.includes(mode))) {
    return false;
  }

  if (!isRecord(product.defaultServing)
    || !isFiniteNumber(product.defaultServing.amount)
    || !isNonEmptyString(product.defaultServing.unit)
    || !isNonEmptyString(product.defaultServing.label)) {
    return false;
  }

  if (!isRecord(product.density)
    || !isFiniteNumber(product.density.gramsPerTeaspoon)
    || !isFiniteNumber(product.density.gramsPerTablespoon)) {
    return false;
  }

  if (!isRecord(product.per100)
    || METRIC_FIELDS.some((field) => {
      const value = product.per100[field];
      return value !== undefined && value !== null && !isFiniteNumber(value);
    })) {
    return false;
  }

  return Array.isArray(product.alternatives)
    && product.alternatives.every(isNonEmptyString);
}

function isValidProducts(products) {
  return Array.isArray(products) && products.length > 0 && products.every(isValidProduct);
}

function isValidBulletin(bulletin) {
  const sections = ["general", "calories", "sugar", "caffeine"];
  return isRecord(bulletin) && sections.every((section) =>
    isRecord(bulletin[section])
    && isNonEmptyString(bulletin[section].title)
    && isNonEmptyString(bulletin[section].body)
  );
}

function createFallbackBulletin() {
  return {
    general: {
      title: "Understanding nutrition information",
      body: "Use serving sizes and visual comparisons as educational estimates. Individual needs vary."
    },
    calories: {
      title: "Calories and energy",
      body: "Calories measure energy in food and drink. Energy needs vary from person to person."
    },
    sugar: {
      title: "Understanding sugar",
      body: "Consider added sugar in the context of an overall eating pattern; naturally occurring sugars are not the same as added sugars."
    },
    caffeine: {
      title: "Caffeine and alertness",
      body: "Caffeine can affect alertness and sleep. Sensitivity and appropriate limits vary between people."
    }
  };
}

export async function getProducts() {
  const products = await fetchJson(PRODUCT_URL, "Product catalog");
  if (!isValidProducts(products)) {
    throw createDataError("Product catalog", "data did not match the product contract");
  }
  return products;
}

export async function getProductById(id) {
  const products = await getProducts();
  return products.find((product) => product.id === id) ?? null;
}

export async function getBulletin() {
  try {
    const bulletin = await fetchJson(BULLETIN_URL, "Information bulletin");
    if (!isValidBulletin(bulletin)) {
      throw createDataError("Information bulletin", "data did not match the bulletin contract");
    }
    return bulletin;
  } catch {
    return createFallbackBulletin();
  }
}

export function formatMetricValue(value) {
  return isFiniteNumber(value) ? String(value) : MISSING_VALUE;
}
