import { ProbabilityInputs, ProbabilityResult } from "@/types/probability";

const validateProbability = (name: string, value: number): void => {
  if (!Number.isFinite(value) || value < 0 || value > 1) {
    throw new RangeError(
      `${name} must be a finite probability between 0 and 1.`,
    );
  }
};

export function calculateProbabilities(
  inputs: ProbabilityInputs,
): ProbabilityResult {
  const { faultProbability, detectionRate, falsePositiveRate } = inputs;

  // Validate inputs
  validateProbability("faultProbability", faultProbability);
  validateProbability("detectionRate", detectionRate);
  validateProbability("falsePositiveRate", falsePositiveRate);

  // Complementary probabilities
  const healthyProbability = 1 - faultProbability;
  const missRate = 1 - detectionRate;
  const trueNegativeRate = 1 - falsePositiveRate;

  // Joint probabilities
  const faultAndAlert = faultProbability * detectionRate;
  const faultAndNoAlert = faultProbability * missRate;

  const healthyAndAlert = healthyProbability * falsePositiveRate;
  const healthyAndNoAlert = healthyAndAlert * trueNegativeRate;

  // Law of total probabilities
  const alertProbability = faultAndAlert + healthyAndAlert;
  const noAlertProbability = faultAndNoAlert + healthyAndNoAlert;

  // Bayes' theorem
  const faultGivenAlert =
    alertProbability > 0 ? faultAndAlert / alertProbability : null;

  const faultGivenNoAlert =
    noAlertProbability > 0 ? faultAndNoAlert / noAlertProbability : null;

  const healthyGivenAlert =
    alertProbability > 0 ? healthyAndAlert / alertProbability : null;

  const healthyGivenNoAlert =
    noAlertProbability > 0 ? healthyAndNoAlert / noAlertProbability : null;

  return {
    faultProbability,
    detectionRate,
    falsePositiveRate,

    healthyProbability,
    missRate,
    trueNegativeRate,

    alertProbability,
    noAlertProbability,

    faultAndAlert,
    faultAndNoAlert,
    healthyAndAlert,
    healthyAndNoAlert,

    faultGivenAlert,
    healthyGivenAlert,
    faultGivenNoAlert,
    healthyGivenNoAlert,
  };
}
