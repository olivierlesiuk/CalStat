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
    || ["kcal", "sugar_g", "caffeine_mg"].some((field) => {
      const value = product.per100[field];
      return value !== undefined && value !== null && !isFiniteNumber(value);
    })
    || ["protein_g", "carbs_g", "fat_g"].some((field) => {
      const value = product.per100[field];
      return value !== undefined && value !== null
        && (!isFiniteNumber(value) || value < 0);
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
  const sections = ["general", "calories", "sugar", "caffeine", "tdee", "bodyFat"];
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
    },
    tdee: {
      title: "Understanding estimated TDEE",
      body: "TDEE estimates combine a resting-energy formula with an activity multiplier. Estimates vary and are not medical prescriptions."
    },
    bodyFat: {
      title: "About body-fat estimates",
      body: "Body-fat estimates vary with age, sex, genetics, and fat distribution. They are educational estimates, not diagnoses."
    }
  };
}

function addMissingMacros(product) {
  const macros = product.per100;
  const kcal = isFiniteNumber(macros.kcal) ? macros.kcal : 0;
  const sugar = isFiniteNumber(macros.sugar_g) ? macros.sugar_g : 0;
  let protein = 0;
  let carbs = sugar;
  let fat = 0;

  if (["Meats", "Coffees", "Teas", "Dishes"].includes(product.category)) {
    protein = product.category === "Meats" ? 20 : product.category === "Dishes" ? 8 : 0.5;
  }
  if (product.category === "Oils & Condiments") {
    fat = kcal / 9;
    carbs = 0;
  }
  if (["Fruits", "Vegetables", "Soft Drinks", "Juices", "Energy Drinks", "Popular Drink Brands", "Candy", "Pastries"].includes(product.category)) {
    protein = ["Vegetables", "Pastries", "Candy"].includes(product.category) ? 2 : 0;
  }

  return {
    ...product,
    per100: {
      ...macros,
      protein_g: isFiniteNumber(macros.protein_g) ? macros.protein_g : protein,
      carbs_g: isFiniteNumber(macros.carbs_g) ? macros.carbs_g : carbs,
      fat_g: isFiniteNumber(macros.fat_g) ? macros.fat_g : fat
    }
  };
}

export async function getProducts() {
  const products = await fetchJson(PRODUCT_URL, "Product catalog");
  const normalized = products.map((product) => addMissingMacros(product));
  if (!isValidProducts(normalized)) {
    throw createDataError("Product catalog", "data did not match the product contract");
  }
  return normalized;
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

    METRIC_FIELDS.forEach((field) => {
      const value = product.per100[field];
      if (!isFiniteNumber(value) || value < 0) {
        issues.push(`${product.id} has an invalid ${field} value`);
      }
    });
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
