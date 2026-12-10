function mifflinRestingEnergy(sex, weightKg, heightCm, age) {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  if (sex === "average") {
    return (mifflinRestingEnergy("male", weightKg, heightCm, age)
      + mifflinRestingEnergy("female", weightKg, heightCm, age)) / 2;
  }
  return base + (sex === "male" ? 5 : -161);
}

function harrisRestingEnergy(sex, weightKg, heightCm, age) {
  if (sex === "average") {
    return (harrisRestingEnergy("male", weightKg, heightCm, age)
      + harrisRestingEnergy("female", weightKg, heightCm, age)) / 2;
  }
  return sex === "male"
    ? 88.362 + 13.397 * weightKg + 4.799 * heightCm - 5.677 * age
    : 447.593 + 9.247 * weightKg + 3.098 * heightCm - 4.33 * age;
}

function katchRestingEnergy(weightKg, bodyFat) {
  return 370 + 21.6 * weightKg * (1 - bodyFat / 100);
}

export function calculateTdeeEstimates({ sex, weightKg, heightCm, age, activity, bodyFat }) {
  return {
    mifflin: Math.round(mifflinRestingEnergy(sex, weightKg, heightCm, age) * activity),
    harris: Math.round(harrisRestingEnergy(sex, weightKg, heightCm, age) * activity),
    katch: bodyFat === null
      ? null
      : Math.round(katchRestingEnergy(weightKg, bodyFat) * activity)
  };
}

export function selectTdeeEstimate(estimates, equation) {
  if (equation !== "average") {
    return estimates[equation] ?? null;
  }
  const available = Object.values(estimates).filter(Number.isFinite);
  return available.length
    ? Math.round(available.reduce((total, value) => total + value, 0) / available.length)
    : null;
}
