import { clearTdeeProfile, getTextScale, getTheme, setTextScale, setTheme } from "./storage.js";
import {
  applyLocale,
  getLocale,
  navigateToLocale,
  pageFile,
  pageUrl,
  redirectToSavedLocale,
  translate
} from "./locale.js";

import("./motion.js").catch((error) => {
  console.error("CalStat's optional motion enhancement could not be loaded.", error);
});

function createLink(label, href) {
  const link = document.createElement("a");
  link.href = pageUrl(getLocale(), href);
  link.textContent = translate(label);
  return link;
}

function createSectionLink(label, section) {
  const link = document.createElement("a");
  link.href = `${window.location.pathname}#${section}`;
  link.textContent = translate(label);
  return link;
}

function createButton(label, accessibleName) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = translate(label);
  button.setAttribute("aria-label", translate(accessibleName));
  return button;
}

function createLanguageSelect() {
  const select = document.createElement("select");
  select.setAttribute("aria-label", translate("Language"));

  const options = [["en", "EN"], ["pl", "PL"], ["es", "ES"], ["de", "DE"]];

  options.forEach(([value, label]) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    select.append(option);
  });

  select.value = getLocale();
  select.addEventListener("change", () => navigateToLocale(select.value));
  return select;
}

function mountNavigation() {
  const mount = document.querySelector("[data-site-nav]");
  if (!mount) {
    return;
  }

  const nav = document.createElement("nav");
  nav.setAttribute("aria-label", translate("Main navigation"));
  const brandLink = createLink("CalStat", "index.html");
  brandLink.className = "site-brand";
  const brandMark = document.createElement("img");
  brandMark.src = "/assets/avocado-with-a-smile-svgrepo-com.svg";
  brandMark.alt = "";
  brandMark.setAttribute("aria-hidden", "true");
  brandLink.prepend(brandMark);
  const pageLinks = pageFile() === "index.html"
    ? [
      createSectionLink("Explore", "explore"),
      createSectionLink("How it works", "how-it-works"),
      createSectionLink("TDEE", "tdee")
    ]
    : [
      createLink("Metrics", "mode.html"),
      createLink("Catalog", "catalog.html"),
      createLink("TDEE", "tdee.html")
    ];
  nav.append(
    brandLink,
    ...pageLinks
  );

  const themeToggle = createButton("Dark mode", "Toggle dark mode");
  const scaleToggle = createButton("A+", "Increase text size");
  const languageSelect = createLanguageSelect();
  nav.append(themeToggle, scaleToggle, languageSelect);

  let theme = getTheme();
  let textScale = getTextScale();

  function applyPreferences() {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.scale = textScale;
    themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    themeToggle.title = translate(theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    scaleToggle.setAttribute("aria-pressed", String(textScale === "large"));
    scaleToggle.setAttribute(
      "aria-label",
      translate(textScale === "large" ? "Use normal text size" : "Increase text size")
    );
  }

  themeToggle.addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    setTheme(theme);
    applyPreferences();
  });

  scaleToggle.addEventListener("click", () => {
    textScale = textScale === "large" ? "normal" : "large";
    setTextScale(textScale);
    applyPreferences();
  });

  mount.replaceChildren(nav);
  applyPreferences();
}

function mountTdeeReset() {
  const footer = document.querySelector("footer");
  if (!footer) return;

  const button = createButton("Reset TDEE", "Reset saved TDEE estimate");
  button.className = "tdee-reset-button";
  button.title = "Clear only your saved CalStat TDEE estimate";
  button.addEventListener("click", () => {
    if (!clearTdeeProfile()) return;
    window.dispatchEvent(new CustomEvent("calstat:tdee-reset"));
    window.location.reload();
  });
  footer.append(button);
}

if (!redirectToSavedLocale()) {
  applyLocale();
  mountNavigation();
  mountTdeeReset();
}
