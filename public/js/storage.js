const THEME_KEY = "calstat_theme";
const TEXT_SCALE_KEY = "calstat_text_scale";

export function getTheme() {
  try {
    return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function setTheme(theme) {
  if (theme !== "light" && theme !== "dark") {
    return;
  }

  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    return;
  }
}

export function getTextScale() {
  try {
    return localStorage.getItem(TEXT_SCALE_KEY) === "large" ? "large" : "normal";
  } catch {
    return "normal";
  }
}

export function setTextScale(scale) {
  if (scale !== "normal" && scale !== "large") {
    return;
  }

  try {
    localStorage.setItem(TEXT_SCALE_KEY, scale);
  } catch {
    return;
  }
}
