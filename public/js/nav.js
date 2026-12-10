import { clearTdeeProfile, getTextScale, getTheme, setTextScale, setTheme } from "./storage.js";

function createLink(label, href) {
  const link = document.createElement("a");
  link.href = href;
  link.textContent = label;
  return link;
}

function createButton(label, accessibleName) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.setAttribute("aria-label", accessibleName);
  return button;
}

function createLanguageSelect() {
  const select = document.createElement("select");
  select.setAttribute("aria-label", "Language");

  const options = [
    ["en", "EN", false],
    ["pl", "PL - Coming soon", true],
    ["es", "ES - Coming soon", true],
    ["de", "DE - Coming soon", true]
  ];

  options.forEach(([value, label, disabled]) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    option.disabled = disabled;
    select.append(option);
  });

  return select;
}

function mountNavigation() {
  const mount = document.querySelector("[data-site-nav]");
  if (!mount) {
    return;
  }

  const nav = document.createElement("nav");
  nav.setAttribute("aria-label", "Main navigation");
  nav.append(
    createLink("CalStat", "index.html"),
    createLink("Metrics", "mode.html"),
    createLink("Catalog", "catalog.html"),
    createLink("TDEE", "tdee.html")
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
    themeToggle.title = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    scaleToggle.setAttribute("aria-pressed", String(textScale === "large"));
    scaleToggle.setAttribute(
      "aria-label",
      textScale === "large" ? "Use normal text size" : "Increase text size"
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

mountNavigation();
mountTdeeReset();
