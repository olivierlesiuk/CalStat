const THEME_KEY = "calstat_theme";
const TEXT_SCALE_KEY = "calstat_text_scale";
const TDEE_PROFILE_KEY = "calstat_tdee_profile";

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

function isFiniteInRange(value, minimum, maximum) {
  return typeof value === "number" && Number.isFinite(value)
    && value >= minimum && value <= maximum;
}

export function validateTdeeProfile(profile) {
  if (!profile || typeof profile !== "object") {
    return null;
  }
  if (!isFiniteInRange(profile.age, 18, 120)
    || !isFiniteInRange(profile.weightKg, 25, 300)
    || !isFiniteInRange(profile.heightCm, 120, 230)) {
    return null;
  }
  if (!["male", "female", "average"].includes(profile.sex)) {
    return null;
  }
  if (!["mifflin", "harris", "katch", "average"].includes(profile.equation)) {
    return null;
  }
  if (!isFiniteInRange(profile.activity, 1.2, 1.9)) {
    return null;
  }
  if (!isFiniteInRange(profile.goalAdjustment, -750, 750)) {
    return null;
  }

  const validMacros = ["balanced", "protein", "highCarb"];
  if (!validMacros.includes(profile.macroSplit)) {
    return null;
  }

  if (profile.bodyFat !== null
    && !isFiniteInRange(profile.bodyFat, 5, 50)) {
    return null;
  }
  if (profile.bodyFat !== null && profile.bodyFat % 5 !== 0) {
    return null;
  }
  if (profile.equation === "katch" && profile.bodyFat === null) {
    return null;
  }
  if (profile.advancedEnabled !== undefined && typeof profile.advancedEnabled !== "boolean") {
    return null;
  }
  if (!isFiniteInRange(profile.tdee, 500, 10000)) {
    return null;
  }
  return { ...profile };
}

export function getTdeeProfile() {
  try {
    const raw = localStorage.getItem(TDEE_PROFILE_KEY);
    if (!raw) {
      return null;
    }
    return validateTdeeProfile(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function setTdeeProfile(profile) {
  const validated = validateTdeeProfile(profile);
  if (!validated) {
    return false;
  }
  try {
    localStorage.setItem(TDEE_PROFILE_KEY, JSON.stringify(validated));
    return true;
  } catch {
    return false;
  }
}

export function isTdeeResetPending() {
  try {
    return sessionStorage.getItem("calstat_tdee_reset_pending") === "true";
  } catch {
    return false;
  }
}

export function clearTdeeResetMarker() {
  try {
    sessionStorage.removeItem("calstat_tdee_reset_pending");
  } catch {
    return;
  }
}

export function clearTdeeProfile() {
  try {
    sessionStorage.setItem("calstat_tdee_reset_pending", "true");
    localStorage.removeItem(TDEE_PROFILE_KEY);
    return true;
  } catch {
    return false;
  }
}
