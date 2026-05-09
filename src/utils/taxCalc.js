import { PERSONAL_BRACKETS, CORPORATE_TAX_RATE } from "../data/taxBrackets";

/**
 * Calculate personal income tax using Rwanda PAYE brackets.
 * @param {number} yearlyIncome - Annual gross income in RWF
 * @returns {{ tax, netYearly, taxMonthly, netMonthly, effectiveRate }}
 */
export function calcPersonalTax(yearlyIncome) {
  let tax = 0;

  for (const bracket of PERSONAL_BRACKETS) {
    if (yearlyIncome > bracket.min) {
      const top = bracket.max === Infinity ? yearlyIncome : bracket.max;
      const taxable = Math.min(yearlyIncome, top) - bracket.min;
      tax += taxable * bracket.rate;
    }
  }

  const netYearly = yearlyIncome - tax;

  return {
    tax,
    netYearly,
    taxMonthly: tax / 12,
    netMonthly: netYearly / 12,
    effectiveRate: yearlyIncome > 0 ? tax / yearlyIncome : 0,
  };
}

/**
 * Calculate business / corporate tax.
 * @param {number} yearlyRevenue
 * @param {number} yearlyExpenses
 * @param {boolean} vatEnabled
 * @param {number} vatRate  - e.g. 18 for 18%
 * @returns {{ profit, tax, net, vat, effectiveRate }}
 */
export function calcBusinessTax(yearlyRevenue, yearlyExpenses, vatEnabled, vatRate) {
  const profit = yearlyRevenue - yearlyExpenses;
  const tax = profit > 0 ? profit * CORPORATE_TAX_RATE : 0;
  const net = profit - tax;
  const vat = vatEnabled ? yearlyRevenue * (vatRate / 100) : 0;
  const effectiveRate = profit > 0 ? tax / profit : 0;

  return { profit, tax, net, vat, effectiveRate };
}
