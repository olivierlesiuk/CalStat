import { translateBulletin } from "./locale.js";

const PRODUCT_URL = "./assets/data/products.json";
const BULLETIN_URL = "./assets/data/bulletin.json";
const VALID_MODES = ["calories", "sugar", "caffeine"];
const VALID_VESSELS = ["mug", "glass", "plate", "bowl"];
const MACRO_FIELDS = ["protein_g", "carbs_g", "fat_g"];
const NUTRIENT_FIELDS = ["kcal", "sugar_g", "caffeine_mg", ...MACRO_FIELDS];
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
const MISSING_VALUE = "Uh, oh! This information is missing.";
const REQUIRED_CATEGORIES = [
  "Coffees",
  "Teas",
  "Energy Drinks",
  "Soft Drinks",
  "Juices",
  "Popular Drink Brands",
  "Dishes",
  "Fruits",
  "Vegetables",
  "Meats",
  "Pastries",
  "Oils & Condiments",
  "Snacks",
  "Candy",
  "Fast Food"
];
const DRINK_CATEGORIES = REQUIRED_CATEGORIES.slice(0, 6);
const FOOD_CATEGORIES = REQUIRED_CATEGORIES.slice(6);

function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasExactKeys(value, expectedKeys) {
  if (!isRecord(value)) {
    return false;
  }
  const keys = Object.keys(value);
  return keys.length === expectedKeys.length
    && expectedKeys.every((key) => Object.hasOwn(value, key));
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isFiniteNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}

function isValidPaletteColor(value) {
  const match = value.match(/^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})(?:\s*,\s*(0|1|0?\.\d+))?\s*\)$/);
  if (!match || value.startsWith("rgba") !== (match[4] !== undefined)) {
    return false;
  }
  return match.slice(1, 4).every((channel) => Number(channel) <= 255)
    && (match[4] === undefined || Number(match[4]) <= 1);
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
  if (!hasExactKeys(product, REQUIRED_PRODUCT_FIELDS)) {
    return false;
  }

  if (!["id", "name", "brand", "category", "paletteColor", "description"]
    .every((field) => isNonEmptyString(product[field]))) {
    return false;
  }
  if (!REQUIRED_CATEGORIES.includes(product.category)
    || !isValidPaletteColor(product.paletteColor)) {
    return false;
  }

  if (typeof product.isTea !== "boolean" || typeof product.isHealthyChoice !== "boolean") {
    return false;
  }

  if (!VALID_VESSELS.includes(product.vesselType)
    || !Array.isArray(product.modes)
    || product.modes.length === 0
    || new Set(product.modes).size !== product.modes.length
    || product.modes.some((mode) => !VALID_MODES.includes(mode))) {
    return false;
  }

  if (!hasExactKeys(product.defaultServing, ["amount", "unit", "label"])
    || !isFiniteNumber(product.defaultServing.amount)
    || product.defaultServing.amount < 0
    || product.defaultServing.amount > 1000
    || !["g", "ml"].includes(product.defaultServing.unit)
    || !isNonEmptyString(product.defaultServing.label)) {
    return false;
  }

  if (!hasExactKeys(product.density, ["gramsPerTeaspoon", "gramsPerTablespoon"])
    || !isFiniteNumber(product.density.gramsPerTeaspoon)
    || product.density.gramsPerTeaspoon <= 0
    || !isFiniteNumber(product.density.gramsPerTablespoon)
    || product.density.gramsPerTablespoon <= 0) {
    return false;
  }

  if (!hasExactKeys(product.per100, NUTRIENT_FIELDS)
    || NUTRIENT_FIELDS.some((field) => !isFiniteNumber(product.per100[field])
      || product.per100[field] < 0)
    || MACRO_FIELDS.reduce((total, field) => total + product.per100[field], 0) > 100.01
    || product.per100.sugar_g > product.per100.carbs_g + 0.01) {
    return false;
  }

  return Array.isArray(product.alternatives)
    && product.alternatives.every(isNonEmptyString);
}

function isValidProducts(products) {
  return Array.isArray(products) && products.length >= 100 && products.every(isValidProduct);
}

function isValidBulletin(bulletin) {
  const sections = ["general", "calories", "sugar", "caffeine", "tdee", "bodyFat"];
  return hasExactKeys(bulletin, sections) && sections.every((section) =>
    hasExactKeys(bulletin[section], ["title", "body"])
    && isNonEmptyString(bulletin[section].title)
    && isNonEmptyString(bulletin[section].body)
  );
}

export async function getProducts() {
  const products = await fetchJson(PRODUCT_URL, "Product catalog");
  if (!isValidProducts(products)) {
    throw createDataError("Product catalog", "data did not match the product contract");
  }
  validateCatalogIntegrity(products);
  return products;
}

export async function getProductById(id) {
  if (!isNonEmptyString(id)) {
    throw createDataError("Product lookup", "id must be a non-empty string");
  }
  const products = await getProducts();
  return products.find((product) => product.id === id) ?? null;
}

export async function getBulletin() {
  const bulletin = await fetchJson(BULLETIN_URL, "Information bulletin");
  if (!isValidBulletin(bulletin)) {
    throw createDataError("Information bulletin", "data did not match the bulletin contract");
  }
  return translateBulletin(bulletin);
}

export function formatMetricValue(value) {
  return isFiniteNumber(value) ? String(value) : MISSING_VALUE;
}

export function validateCatalogIntegrity(products) {
  const issues = [];

  if (!isValidProducts(products)) {
    throw createDataError("Catalog integrity", "products do not match the product contract");
  }

  const productsById = new Map();
  products.forEach((product) => {
    if (productsById.has(product.id)) {
      issues.push(`Duplicate product id: ${product.id}`);
    }
    productsById.set(product.id, product);
  });

  REQUIRED_CATEGORIES.forEach((category) => {
    if (!products.some((product) => product.category === category)) {
      issues.push(`Missing category: ${category}`);
    }
  });

  products.forEach((product) => {
    product.alternatives.forEach((alternativeId) => {
      if (!productsById.has(alternativeId)) {
        issues.push(`${product.id} has an unresolved alternative: ${alternativeId}`);
      }
    });

    if (!VALID_VESSELS.includes(product.vesselType)) {
      issues.push(`${product.id} has an invalid vessel type: ${product.vesselType}`);
    }

    if (product.category === "Teas" && !product.isTea) {
      issues.push(`${product.id} is in Teas but isTea is false`);
    }
    if (product.isTea && product.category !== "Teas") {
      issues.push(`${product.id} is flagged as tea outside the Teas category`);
    }

    const teaspoon = product.density.gramsPerTeaspoon;
    const tablespoon = product.density.gramsPerTablespoon;
    if (teaspoon < 0.5 || teaspoon > 10 || tablespoon < 1.5 || tablespoon > 30
      || tablespoon < teaspoon * 2 || tablespoon > teaspoon * 4) {
      issues.push(`${product.id} has implausible spoon density values`);
    }

    NUTRIENT_FIELDS.forEach((field) => {
      const value = product.per100[field];
      if (!isFiniteNumber(value) || value < 0) {
        issues.push(`${product.id} has an invalid ${field} value`);
      }
    });

    if (new Set(product.alternatives).size !== product.alternatives.length
      || product.alternatives.includes(product.id)) {
      issues.push(`${product.id} has duplicate or self-referencing alternatives`);
    }
  });

  const healthyProducts = products.filter((product) => product.isHealthyChoice);
  const hasHealthyDrink = healthyProducts.some((product) => DRINK_CATEGORIES.includes(product.category));
  const hasHealthyFood = healthyProducts.some((product) => FOOD_CATEGORIES.includes(product.category));
  if (healthyProducts.length < 10 || !hasHealthyDrink || !hasHealthyFood) {
    issues.push("At least 10 healthy choices must cover both drink and food categories");
  }

  if (issues.length > 0) {
    const error = createDataError("Catalog integrity", issues.join("; "));
    error.issues = issues;
    throw error;
  }

  return {
    productCount: products.length,
    categoryCount: new Set(products.map((product) => product.category)).size,
    healthyChoiceCount: healthyProducts.length
  };
}
