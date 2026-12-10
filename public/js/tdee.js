import { getBulletin } from "./data.js";
import { formatNumber, translate } from "./locale.js";
import { clearTdeeResetMarker, getTdeeProfile, isTdeeResetPending, setTdeeProfile } from "./storage.js";
import { calculateTdeeEstimates, selectTdeeEstimate } from "./tdee-math.js";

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
const specificEquationOptions = document.querySelector("#specific-equation-options");
const goalPanel = document.querySelector("#goal-panel");
const goalRange = document.querySelector("#goal-adjustment");
const errorMessage = document.querySelector("#tdee-error");
const result = document.querySelector("#tdee-result");
const selectedEquationLabel = document.querySelector("#selected-equation");
const equationValues = document.querySelector("#equation-values");
const equationNote = document.querySelector("#equation-note");
const savedState = document.querySelector("#saved-state");
let bulletinRequestId = 0;

const macroSplits = {
  balanced: [25, 45, 30],
  protein: [30, 40, 30],
  highCarb: [20, 55, 25]
};

let macroSplit = "balanced";
let estimates = null;
let lastBulletinTrigger = null;

function rounded(value) {
  return Math.round(value);
}

function selectedEquation() {
  if (advancedToggle.getAttribute("aria-pressed") !== "true") {
    return "average";
  }
  const selected = form.querySelector("input[name='equation']:checked")?.value;
  return ["average", "mifflin", "harris", "katch"].includes(selected) ? selected : "average";
}

function availableEstimateAverage() {
  return selectTdeeEstimate(estimates, "average");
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
  if (!Number.isInteger(age) || age < 18 || age > 120) {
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
  if (!["male", "female", "average"].includes(sexSelect.value)) {
    return "Choose a valid equation option.";
  }
  if (![1.2, 1.375, 1.55, 1.725, 1.9].includes(Number(activitySelect.value))) {
    return "Choose a valid weekly activity estimate.";
  }
  return null;
}

function calculate() {
  const issue = validateInputs();
  if (issue) {
    errorMessage.textContent = translate(issue);
    errorMessage.hidden = false;
    estimates = null;
    result.textContent = translate("Your TDEE is: — kcal/day");
    equationValues.replaceChildren();
    savedState.textContent = translate("No estimate saved yet.");
    advancedToggle.disabled = true;
    equationOptions.disabled = true;
    specificEquationOptions.hidden = true;
    form.querySelector("input[value='average']").checked = true;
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
  estimates = calculateTdeeEstimates({
    age,
    weightKg: weight,
    heightCm: height,
    sex,
    activity,
    bodyFat
  });

  const available = estimates.katch !== null;
  if (!available && selectedEquation() === "katch") {
    form.querySelector("input[value='average']").checked = true;
  }
  renderResults();
  equationOptions.disabled = false;
  advancedToggle.disabled = false;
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
    term.textContent = translate(label);
    detail.textContent = `${formatNumber(rounded(value))} kcal/day`;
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
  const equationNames = {
    average: "Average of available formulas",
    mifflin: "Mifflin-St Jeor",
    harris: "Revised Harris-Benedict",
    katch: "Katch-McArdle"
  };
  const tdee = equation === "average"
    ? availableEstimateAverage()
    : (selectTdeeEstimate(estimates, equation) ?? estimates.mifflin);
  const minimumAdjustment = Math.max(-750, Math.ceil((50 - tdee) / 50) * 50);
  goalRange.min = String(minimumAdjustment);
  if (Number(goalRange.value) < minimumAdjustment) {
    goalRange.value = String(minimumAdjustment);
  }
  result.textContent = translate("Your TDEE is: {value} kcal/day", {
    value: formatNumber(rounded(tdee))
  });
  selectedEquationLabel.textContent = translate("Chosen formula: {name}", {
    name: translate(equationNames[equation])
  });

  renderEquationValues();
  const adjustment = Number(goalRange.value);
  const goal = tdee + adjustment;
  const goalOutput = document.querySelector("#goal-output");
  if (adjustment === 0) goalOutput.textContent = translate("Maintenance (0 kcal/day)");
  else goalOutput.textContent = translate(
    adjustment < 0 ? "Loss target ({adjustment} kcal/day)" : "Bulking target ({adjustment} kcal/day)",
    { adjustment: `${adjustment > 0 ? "+" : ""}${adjustment}` }
  );

  const percentages = macroSplits[macroSplit];
  const maintenance = macroGrams(tdee);
  const selectedGoal = macroGrams(goal);
  const container = document.querySelector("#macro-results");
  container.replaceChildren();

  const heading = document.createElement("p");
  heading.textContent = translate("{protein}% protein / {carbohydrate}% carbohydrate / {fat}% fat", {
    protein: percentages[0],
    carbohydrate: percentages[1],
    fat: percentages[2]
  });
  const maintenanceLine = document.createElement("p");
  maintenanceLine.textContent = translate("Maintenance: P {protein} g · C {carbs} g · F {fat} g", {
    protein: formatNumber(Math.round(maintenance.protein)),
    carbs: formatNumber(Math.round(maintenance.carbs)),
    fat: formatNumber(Math.round(maintenance.fat))
  });
  const goalLine = document.createElement("p");
  goalLine.textContent = translate("Selected goal ({goal} kcal): P {protein} g · C {carbs} g · F {fat} g", {
    goal: formatNumber(Math.round(goal)),
    protein: formatNumber(Math.round(selectedGoal.protein)),
    carbs: formatNumber(Math.round(selectedGoal.carbs)),
    fat: formatNumber(Math.round(selectedGoal.fat))
  });
  container.append(heading, maintenanceLine, goalLine);

  equationNote.textContent = translate("The selected estimate is adjusted by a weekly activity multiplier. TDEE is an estimate, not a fixed requirement.");

  // Goal controls remain visible; disabled state is the only unavailable condition.
}

function saveProfile() {
  if (isTdeeResetPending()) return false;
  if (!estimates) return false;
  const selected = selectedEquation();
  const tdee = selected === "average"
    ? availableEstimateAverage()
    : (selectTdeeEstimate(estimates, selected) ?? estimates.mifflin);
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
    ? translate("Saved estimate: {value} kcal/day", { value: formatNumber(rounded(tdee)) })
    : translate("The estimate could not be saved in this browser.");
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
  const advancedEnabled = profile.advancedEnabled ?? profile.equation !== "average";
  const equation = form.querySelector(`input[name='equation'][value='${profile.equation}']`);
  const averageRadio = form.querySelector("input[name='equation'][value='average']");
  if (equation && advancedEnabled) equation.checked = true;
  else if (averageRadio) averageRadio.checked = true;
  advancedToggle.setAttribute("aria-pressed", String(advancedEnabled));
  advancedToggle.setAttribute("aria-expanded", String(advancedEnabled));
  specificEquationOptions.hidden = !advancedEnabled;
  updateBodyFatOption();
  document.querySelectorAll("[data-macro]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.macro === macroSplit));
  });
  calculate();
}

function updateBodyFatOption() {
  const available = bodyFatSelect.value !== "";
  katchOption.hidden = !available;
  const description = document.querySelector("#body-fat-description");
  if (available) {
    const value = Number(bodyFatSelect.value);
    description.textContent = translate("About {value}% is a broad visual estimate for some adults. Appearance varies with sex, age, genetics, muscle, and fat distribution; it is not a diagnosis.", { value });
  } else {
    description.textContent = translate("Appearance varies with age, sex, genetics, and fat distribution. This is an estimate, not a diagnosis.");
  }
}

advancedToggle.addEventListener("click", () => {
  const opening = specificEquationOptions.hidden;
  specificEquationOptions.hidden = !opening;
  if (!opening) {
    form.querySelector("input[value='average']").checked = true;
  }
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

async function openBulletin(section, trigger) {
  const dialog = document.querySelector("#tdee-bulletin");
  const title = document.querySelector("#tdee-bulletin-title");
  const content = document.querySelector("#tdee-bulletin-content");
  const requestId = ++bulletinRequestId;
  lastBulletinTrigger = trigger;
  content.textContent = translate("Loading bulletin...");
  dialog.showModal();
  dialog.querySelector("[data-dialog-close]").focus();
  try {
    const bulletin = await getBulletin();
    if (!dialog.open || requestId !== bulletinRequestId) return;
    title.textContent = bulletin[section].title;
    const paragraph = document.createElement("p");
    paragraph.textContent = bulletin[section].body;
    content.replaceChildren(paragraph);
  } catch {
    if (!dialog.open || requestId !== bulletinRequestId) return;
    title.textContent = translate("Information unavailable");
    const paragraph = document.createElement("p");
    paragraph.textContent = translate("This information is temporarily unavailable. Please try again later.");
    content.replaceChildren(paragraph);
  }
}

const dialog = document.querySelector("#tdee-bulletin");
const closeButton = dialog.querySelector("[data-dialog-close]");
document.querySelector("#open-tdee-bulletin").addEventListener("click", (event) => openBulletin("tdee", event.currentTarget));
document.querySelector("#open-bodyfat-bulletin").addEventListener("click", (event) => openBulletin("bodyFat", event.currentTarget));
function closeBulletin() {
  if (dialog.open) dialog.close();
  queueMicrotask(() => lastBulletinTrigger?.focus());
}

closeButton.addEventListener("click", closeBulletin);
dialog.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  event.preventDefault();
  closeBulletin();
});
dialog.addEventListener("cancel", () => queueMicrotask(() => lastBulletinTrigger?.focus()));
dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  const insideDialog = event.clientX >= bounds.left
    && event.clientX <= bounds.right
    && event.clientY >= bounds.top
    && event.clientY <= bounds.bottom;
  if (!insideDialog) closeBulletin();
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
equationOptions.disabled = true;
specificEquationOptions.hidden = true;
if (equationValues) equationValues.hidden = true;
advancedToggle.setAttribute("aria-expanded", "false");

if (isTdeeResetPending()) {
  clearTdeeResetMarker();
  estimates = null;
} else {
  restoreProfile();
}
