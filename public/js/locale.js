import { PAGE_METADATA, SUPPORTED_LOCALES, TRANSLATIONS } from "./locale-data.js";

const LANGUAGE_KEY = "calstat_language";
const PAGE_FILES = ["index.html", "mode.html", "catalog.html", "tdee.html", "error.html"];
const NUMBER_LOCALES = { en: "en-US", pl: "pl-PL", es: "es-ES", de: "de-DE" };

function storedLocale() {
  try {
    const saved = localStorage.getItem(LANGUAGE_KEY);
    return SUPPORTED_LOCALES.includes(saved) ? saved : "en";
  } catch {
    return "en";
  }
}

export function getLocale() {
  const segments = window.location.pathname.split("/").filter(Boolean);
  if (SUPPORTED_LOCALES.includes(segments[0])) {
    return segments[0];
  }
  return storedLocale();
}

export function translate(source, values = {}) {
  const percentageLabel = source.match(/^About (\d+)%$/);
  const lookup = percentageLabel ? "About {value}%" : source;
  const replacements = percentageLabel ? { ...values, value: percentageLabel[1] } : values;
  const localized = TRANSLATIONS[getLocale()]?.[lookup] ?? source;
  return localized.replace(/\{(\w+)\}/g, (match, key) =>
    Object.hasOwn(replacements, key) ? String(replacements[key]) : match
  );
}

export function translateProductName(product) {
  if (product.brand === "Generic" || product.brand === "CalStat Mock") {
    return translate(product.name);
  }
  return product.name;
}

export function translateCategory(category) {
  return translate(category);
}

export function translateServingLabel(label) {
  const exact = translate(label);
  if (exact !== label) return exact;
  return label.replace(/\b(?:mug|cup|cups|glass|can|bottle|bowl|portion|serving|slice|burger|wrap|muffin|bagel|roll|cake|piece|pieces|handful|small|medium|large|tablespoon|teaspoon)\b/gi,
    (word) => translate(word.toLowerCase()));
}

export function translateBulletin(bulletin) {
  return Object.fromEntries(Object.entries(bulletin).map(([key, section]) => [
    key,
    { title: translate(section.title), body: translate(section.body) }
  ]));
}

export function pageFile() {
  const segments = window.location.pathname.split("/").filter(Boolean);
  if (SUPPORTED_LOCALES.includes(segments[0])) {
    segments.shift();
  }
  const lastSegment = segments.at(-1);
  if (!lastSegment) {
    return "index.html";
  }
  return PAGE_FILES.includes(lastSegment) ? lastSegment : "error.html";
}

export function pageUrl(locale, page = pageFile()) {
  const prefix = locale === "en" ? "" : `${locale}/`;
  return `/${prefix}${page}`;
}

export function navigateToLocale(locale) {
  if (!SUPPORTED_LOCALES.includes(locale)) return;
  try {
    localStorage.setItem(LANGUAGE_KEY, locale);
  } catch {
    // Language remains available for the current route when storage is blocked.
  }
  const next = new URL(pageUrl(locale), window.location.origin);
  next.search = window.location.search;
  next.hash = window.location.hash;
  window.location.assign(next.href);
}

export function redirectToSavedLocale() {
  const segments = window.location.pathname.split("/").filter(Boolean);
  if (segments[0] && SUPPORTED_LOCALES.includes(segments[0])) return false;
  if (segments.length > 1 || (segments.length === 1 && !PAGE_FILES.includes(segments[0]))) {
    return false;
  }
  const locale = storedLocale();
  if (locale === "en") return false;
  const next = new URL(pageUrl(locale), window.location.origin);
  next.search = window.location.search;
  next.hash = window.location.hash;
  window.location.replace(next.href);
  return true;
}

function translateTree(root) {
  const locale = getLocale();
  if (locale === "en") return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (["SCRIPT", "STYLE"].includes(node.parentElement?.tagName)) continue;
    const source = node.nodeValue;
    const content = source.trim();
    if (!content) continue;
    const leading = source.match(/^\s*/)?.[0] ?? "";
    const trailing = source.match(/\s*$/)?.[0] ?? "";
    node.nodeValue = `${leading}${translate(content)}${trailing}`;
  }
  root.querySelectorAll("[aria-label], [placeholder], [title], [aria-description]")
    .forEach((element) => {
      ["aria-label", "placeholder", "title", "aria-description"].forEach((attribute) => {
        if (element.hasAttribute(attribute)) {
          element.setAttribute(attribute, translate(element.getAttribute(attribute)));
        }
      });
    });
}

function rewriteInternalLinks() {
  document.querySelectorAll("a[href]").forEach((link) => {
    let target;
    try {
      target = new URL(link.getAttribute("href"), document.baseURI);
    } catch {
      return;
    }
    const page = target.pathname.split("/").filter(Boolean).at(-1);
    if (target.origin !== window.location.origin || !PAGE_FILES.includes(page)) return;
    target.pathname = pageUrl(getLocale(), page);
    link.href = `${target.pathname}${target.search}${target.hash}`;
  });
}

function setSeoMetadata() {
  const locale = getLocale();
  const page = pageFile().replace(".html", "");
  const metadata = PAGE_METADATA[locale]?.[page] ?? PAGE_METADATA.en.error;
  document.title = metadata[0];

  let description = document.querySelector('meta[name="description"]');
  if (!description) {
    description = document.createElement("meta");
    description.name = "description";
    document.head.append(description);
  }
  description.content = metadata[1];

  document.querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang]')
    .forEach((link) => link.remove());
  const canonical = document.createElement("link");
  canonical.rel = "canonical";
  canonical.href = new URL(pageUrl(locale), window.location.origin).href;
  document.head.append(canonical);

  for (const alternateLocale of SUPPORTED_LOCALES) {
    const alternate = document.createElement("link");
    alternate.rel = "alternate";
    alternate.hreflang = alternateLocale;
    alternate.href = new URL(pageUrl(alternateLocale), window.location.origin).href;
    document.head.append(alternate);
  }
  const defaultAlternate = document.createElement("link");
  defaultAlternate.rel = "alternate";
  defaultAlternate.hreflang = "x-default";
  defaultAlternate.href = new URL(pageUrl("en"), window.location.origin).href;
  document.head.append(defaultAlternate);

  let structuredData = document.querySelector("#calstat-page-schema");
  if (page === "error") {
    structuredData?.remove();
    structuredData = null;
  } else {
    if (!structuredData) {
      structuredData = document.createElement("script");
      structuredData.id = "calstat-page-schema";
      structuredData.type = "application/ld+json";
      document.head.append(structuredData);
    }
    structuredData.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: metadata[0],
      description: metadata[1],
      url: canonical.href,
      inLanguage: locale,
      isPartOf: {
        "@type": "WebSite",
        name: "CalStat",
        url: new URL(pageUrl(locale, "index.html"), window.location.origin).href
      }
    });
  }

  if (page === "error") {
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      document.head.append(robots);
    }
    robots.content = "noindex, nofollow";
  }
}

export function applyLocale(root = document) {
  const locale = getLocale();
  document.documentElement.lang = locale;
  translateTree(root === document ? document.body : root);
  rewriteInternalLinks();
  setSeoMetadata();
}

export function formatNumber(value, options = {}) {
  return new Intl.NumberFormat(NUMBER_LOCALES[getLocale()] ?? "en-US", options).format(value);
}