import { getBulletin } from "./data.js";
import { clearTdeeResetMarker, getTdeeProfile, isTdeeResetPending, setTdeeProfile } from "./storage.js";

const form = document.querySelector("#tdee-form");
const ageInput = document.querySelector("#age");
const weightInput = document.querySelector("#weight");
const heightInput = document.querySelector("#height");
const sexSelect = document.querySelector("#sex");
const activitySelect = document.querySelector("#activity");
const bodyFatSelect = document.querySelector("#body-fat");
const katchOption = document.querySelector("#katch-option");
const advancedToggle = document.querySelector("#advanced-equation-toggle");
const equationOptions = document.querySelector("#equation-options");
const goalPanel = document.querySelector("#goal-panel");
const goalRange = document.querySelector("#goal-adjustment");
const errorMessage = document.querySelector("#tdee-error");
const result = document.querySelector("#tdee-result");
const equationValues = document.querySelector("#equation-values");
const equationNote = document.querySelector("#equation-note");
const savedState = document.querySelector("#saved-state");

const macroSplits = {
  balanced: [25, 45, 30],
  protein: [30, 40, 30],
  highCarb: [20, 55, 25]
};

let macroSplit = "balanced";
let estimates = null;

function rounded(value) {
  return Math.round(value);
}

function calculateMifflin(sex, weight, height, age) {
  if (sex === "average") {
    return (calculateMifflin("male", weight, height, age)
      + calculateMifflin("female", weight, height, age)) / 2;
  }
  const base = 10 * weight + 6.25 * height - 5 * age;
  return base + (sex === "male" ? 5 : -161);
}

function calculateHarris(sex, weight, height, age) {
  if (sex === "average") {
    return (calculateHarris("male", weight, height, age)
      + calculateHarris("female", weight, height, age)) / 2;
  }
  return sex === "male"
    ? 88.362 + 13.397 * weight + 4.799 * height - 5.677 * age
    : 447.593 + 9.247 * weight + 3.098 * height - 4.33 * age;
}

function calculateKatch(weight, bodyFat) {
  const leanMassKg = weight * (1 - bodyFat / 100);
  return 370 + 21.6 * leanMassKg;
}

function selectedEquation() {
  if (advancedToggle.getAttribute("aria-pressed") !== "true") {
    return "average";
  }
  return form.querySelector("input[name='equation']:checked")?.value || "average";
}

function availableEstimateAverage() {
  const values = [estimates.mifflin, estimates.harris, estimates.katch]
    .filter((value) => Number.isFinite(value));
  return rounded(values.reduce((sum, value) => sum + value, 0) / values.length);
}

function readNumbers() {
  const age = Number(ageInput.value);
  const weight = Number(weightInput.value);
  const height = Number(heightInput.value);
  const bodyFat = bodyFatSelect.value === "" ? null : Number(bodyFatSelect.value);
  return { age, weight, height, bodyFat };
}

function validateInputs() {
  const { age, weight, height, bodyFat } = readNumbers();
  if (!Number.isFinite(age) || age < 18) {
    return "You must be 18 or older to calculate a TDEE estimate.";
  }
  if (!Number.isFinite(weight) || weight < 25 || weight > 300) {
    return "Enter a weight from 25 to 300 kg.";
  }
  if (!Number.isFinite(height) || height < 120 || height > 230) {
    return "Enter a height from 120 to 230 cm.";
  }
  if (bodyFat !== null && (bodyFat < 5 || bodyFat > 50 || bodyFat % 5 !== 0)) {
    return "Choose a body-fat estimate in 5-percentage-point increments.";
  }
  return null;
}

function calculate() {
  const issue = validateInputs();
  if (issue) {
    errorMessage.textContent = issue;
    errorMessage.hidden = false;
    estimates = null;
    result.textContent = "Your TDEE is: — kcal/day";
    equationValues.replaceChildren();
    savedState.textContent = "No estimate saved yet.";
    advancedToggle.disabled = true;
    equationOptions.hidden = true;
    advancedToggle.setAttribute("aria-expanded", "false");
    advancedToggle.setAttribute("aria-pressed", "false");
    goalPanel.classList.add("is-disabled");
    goalRange.disabled = true;
    goalRange.setAttribute("aria-disabled", "true");
    document.querySelector("#goal-prerequisite").hidden = false;
    document.querySelectorAll("[data-macro]").forEach((button) => { button.disabled = true; });
    return false;
  }

  errorMessage.hidden = true;
  const { age, weight, height, bodyFat } = readNumbers();
  const sex = sexSelect.value;
  const activity = Number(activitySelect.value);
  estimates = {
    mifflin: Math.round(calculateMifflin(sex, weight, height, age) * activity),
    harris: Math.round(calculateHarris(sex, weight, height, age) * activity),
    katch: bodyFat === null ? null : Math.round(calculateKatch(weight, bodyFat) * activity)
  };

  const available = estimates.katch !== null;
  if (!available && selectedEquation() === "katch") {
    form.querySelector("input[value='average']").checked = true;
  }
  renderResults();
  advancedToggle.disabled = false;
  advancedToggle.setAttribute("aria-pressed", String(!equationOptions.hidden));
  goalPanel.classList.remove("is-disabled");
  goalRange.disabled = false;
  goalRange.setAttribute("aria-disabled", "false");
  document.querySelector("#goal-prerequisite").hidden = true;
  document.querySelectorAll("[data-macro]").forEach((button) => { button.disabled = false; });
  saveProfile();
  return true;
}

function renderEquationValues() {
  if (!equationValues) return;
  equationValues.replaceChildren();
  if (advancedToggle.getAttribute("aria-pressed") !== "true") {
    equationValues.hidden = true;
    return;
  }
  equationValues.hidden = false;
  for (const [name, value] of Object.entries(estimates)) {
    if (value === null) continue;
    const label = name === "mifflin" ? "Mifflin-St Jeor"
      : name === "harris" ? "Revised Harris-Benedict" : "Katch-McArdle";
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const detail = document.createElement("dd");
    term.textContent = label;
    detail.textContent = `${rounded(value).toLocaleString()} kcal/day`;
    row.append(term, detail);
    equationValues.append(row);
  }
}

function macroGrams(calories) {
  const [proteinPercent, carbPercent, fatPercent] = macroSplits[macroSplit];
  return {
    protein: calories * proteinPercent / 100 / 4,
    carbs: calories * carbPercent / 100 / 4,
    fat: calories * fatPercent / 100 / 9
  };
}

function renderResults() {
  if (!estimates) return;
  const equation = selectedEquation();
  const tdee = equation === "average"
    ? availableEstimateAverage()
    : (estimates[equation] ?? estimates.mifflin);
  result.textContent = `Your TDEE is: ${rounded(tdee).toLocaleString()} kcal/day`;

  renderEquationValues();
  const adjustment = Number(goalRange.value);
  const goal = tdee + adjustment;
  const goalOutput = document.querySelector("#goal-output");
  if (adjustment === 0) goalOutput.textContent = "Maintenance (0 kcal/day)";
  else goalOutput.textContent = `${adjustment < 0 ? "Loss target" : "Bulking target"} (${adjustment > 0 ? "+" : ""}${adjustment} kcal/day)`;

  const percentages = macroSplits[macroSplit];
  const maintenance = macroGrams(tdee);
  const selectedGoal = macroGrams(goal);
  const container = document.querySelector("#macro-results");
  container.replaceChildren();

  const heading = document.createElement("p");
  heading.textContent = `${percentages[0]}% protein / ${percentages[1]}% carbohydrate / ${percentages[2]}% fat`;
  const maintenanceLine = document.createElement("p");
  maintenanceLine.textContent = `Maintenance: P ${maintenance.protein.toFixed(0)} g · C ${maintenance.carbs.toFixed(0)} g · F ${maintenance.fat.toFixed(0)} g`;
  const goalLine = document.createElement("p");
  goalLine.textContent = `Selected goal (${goal.toFixed(0)} kcal): P ${selectedGoal.protein.toFixed(0)} g · C ${selectedGoal.carbs.toFixed(0)} g · F ${selectedGoal.fat.toFixed(0)} g`;
  container.append(heading, maintenanceLine, goalLine);

  equationNote.textContent = "The selected estimate is adjusted by a weekly activity multiplier. TDEE is an estimate, not a fixed requirement.";

  // Goal controls remain visible; disabled state is the only unavailable condition.
}

function saveProfile() {
  if (isTdeeResetPending()) return false;
  if (!estimates) return false;
  const selected = selectedEquation();
  const tdee = selected === "average"
    ? availableEstimateAverage()
    : (estimates[selected] ?? estimates.mifflin);
  const profile = {
    age: Number(ageInput.value),
    weightKg: Number(weightInput.value),
    heightCm: Number(heightInput.value),
    sex: sexSelect.value,
    activity: Number(activitySelect.value),
    bodyFat: bodyFatSelect.value === "" ? null : Number(bodyFatSelect.value),
    equation: selectedEquation(),
    advancedEnabled: advancedToggle.getAttribute("aria-pressed") === "true",
    goalAdjustment: Number(goalRange.value),
    macroSplit,
    tdee
  };
  const saved = setTdeeProfile(profile);
  savedState.textContent = saved
    ? `Saved estimate: ${rounded(tdee).toLocaleString()} kcal/day`
    : "The estimate could not be saved in this browser.";
  return saved;
}

function restoreProfile() {
  const profile = getTdeeProfile();
  if (!profile) return;
  ageInput.value = String(profile.age);
  weightInput.value = String(profile.weightKg);
  heightInput.value = String(profile.heightCm);
  sexSelect.value = profile.sex;
  activitySelect.value = String(profile.activity);
  bodyFatSelect.value = profile.bodyFat === null ? "" : String(profile.bodyFat);
  goalRange.value = String(profile.goalAdjustment);
  macroSplit = profile.macroSplit;
  const equation = form.querySelector(`input[name='equation'][value='${profile.equation}']`);
  if (equation) equation.checked = true;
  const averageRadio = form.querySelector("input[name='equation'][value='average']");
  if (averageRadio) averageRadio.checked = true;
  advancedToggle.setAttribute("aria-pressed", "false");
  advancedToggle.setAttribute("aria-expanded", "false");
  equationOptions.hidden = true;
  updateBodyFatOption();
  document.querySelectorAll("[data-macro]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.macro === macroSplit));
  });
  calculate();

  const averageRadio = form.querySelector("input[name='equation'][value='average']");
  if (averageRadio) averageRadio.checked = true;
  advancedToggle.setAttribute("aria-pressed", "false");
  advancedToggle.setAttribute("aria-expanded", "false");
  equationOptions.hidden = true;
}

function updateBodyFatOption() {
  const available = bodyFatSelect.value !== "";
  katchOption.hidden = !available;
  const description = document.querySelector("#body-fat-description");
  if (available) {
    const value = Number(bodyFatSelect.value);
    description.textContent = `About ${value}% is a broad visual estimate for some adults. Appearance varies with sex, age, genetics, muscle, and fat distribution; it is not a diagnosis.`;
  } else {
    description.textContent = "Appearance varies with age, sex, genetics, and fat distribution. This is an estimate, not a diagnosis.";
  }
}

advancedToggle.addEventListener("click", () => {
  const opening = equationOptions.hidden;
  equationOptions.hidden = !opening;
  advancedToggle.setAttribute("aria-expanded", String(opening));
  advancedToggle.setAttribute("aria-pressed", String(opening));
  renderResults();
  saveProfile();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  calculate();
});

form.addEventListener("input", () => {
  if (estimates) calculate();
});

bodyFatSelect.addEventListener("change", updateBodyFatOption);
goalRange.addEventListener("input", renderResults);
goalRange.addEventListener("change", saveProfile);

document.querySelectorAll("[data-macro]").forEach((button) => {
  button.addEventListener("click", () => {
    macroSplit = button.dataset.macro;
    document.querySelectorAll("[data-macro]").forEach((candidate) => {
      candidate.setAttribute("aria-pressed", String(candidate === button));
    });
    renderResults();
    saveProfile();
  });
});

window.addEventListener("calstat:tdee-reset", () => {
  estimates = null;
});

window.addEventListener("pagehide", saveProfile);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") saveProfile();
});

async function openBulletin(section) {
  const dialog = document.querySelector("#tdee-bulletin");
  const title = document.querySelector("#tdee-bulletin-title");
  const content = document.querySelector("#tdee-bulletin-content");
  content.textContent = "Loading bulletin...";
  dialog.showModal();
  const bulletin = await getBulletin();
  if (!dialog.open) return;
  title.textContent = bulletin[section].title;
  const paragraph = document.createElement("p");
  paragraph.textContent = bulletin[section].body;
  content.replaceChildren(paragraph);
}

const dialog = document.querySelector("#tdee-bulletin");
const closeButton = dialog.querySelector("button[aria-label='Close bulletin']");
document.querySelector("#open-tdee-bulletin").addEventListener("click", () => openBulletin("tdee"));
document.querySelector("#open-bodyfat-bulletin").addEventListener("click", () => openBulletin("bodyFat"));
closeButton.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

document.querySelectorAll("input[name='equation']").forEach((radio) => {
  radio.addEventListener("change", () => {
    renderResults();
    saveProfile();
  });
});

updateBodyFatOption();
advancedToggle.setAttribute("aria-expanded", "false");
advancedToggle.setAttribute("aria-pressed", "false");
equationOptions.hidden = true;
if (equationValues) equationValues.hidden = true;
advancedToggle.setAttribute("aria-expanded", "false");

if (isTdeeResetPending()) {
  clearTdeeResetMarker();
  estimates = null;
} else {
  restoreProfile();
}
