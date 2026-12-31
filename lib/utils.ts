

export function formatNumber(value: number, decimals = 4) {
    return value.toFixed(decimals);
  }  

export function formatPercentage(value: number | null, decimals = 2): string {
  if (value === null) {
    return "N/A";
  }

  const toPercent = (value * 100).toFixed(decimals);

  return `${toPercent}%`;
}

export function percentageToProbability(percentage: number): number {
  return percentage / 100;
}

export function probabilityToPercentage(probability: number): number {
  return probability * 100;
}