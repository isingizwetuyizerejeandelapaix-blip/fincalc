/**
 * Format a number as RWF currency string (no decimals).
 */
export function fmt(n) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(n));
}

/**
 * Format a ratio as a percentage string with 1 decimal place.
 */
export function fmtPct(ratio) {
  return (ratio * 100).toFixed(1) + "%";
}
