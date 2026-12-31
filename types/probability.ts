export interface ProbabilityInputs {
  faultProbability: number;
  detectionRate: number;
  falsePositiveRate: number;
}

export interface ProbabilityResult {
  // Input probabilities
  faultProbability: number;
  detectionRate: number;
  falsePositiveRate: number;

  // Complementary probabilities
  healthyProbability: number;
  missRate: number;
  trueNegativeRate: number;

  // Total probabilities
  alertProbability: number;
  noAlertProbability: number;

  // Joint probabilities
  faultAndAlert: number;
  faultAndNoAlert: number;
  healthyAndAlert: number;
  healthyAndNoAlert: number;

  // Conditional probabilities
  faultGivenAlert: number | null;
  healthyGivenAlert: number | null;
  faultGivenNoAlert: number | null;
  healthyGivenNoAlert: number | null;
}
