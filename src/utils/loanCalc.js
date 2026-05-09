/**
 * Calculate loan results and amortization schedule.
 * @param {number} principal  - Loan amount in RWF
 * @param {number} annualRate - Annual interest rate as percentage (e.g. 16 for 16%)
 * @param {number} months     - Loan duration in months
 * @returns {{ monthly, totalPaid, totalInterest, schedule }}
 */
export function calcLoan(principal, annualRate, months) {
  const r = annualRate / 100 / 12;
  const P = principal;
  const n = months;

  const monthly =
    r === 0
      ? P / n
      : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

  const totalPaid = monthly * n;
  const totalInterest = totalPaid - P;

  let balance = P;
  const schedule = [];

  for (let i = 1; i <= n; i++) {
    const interest = balance * r;
    const principalPart = monthly - interest;
    balance = balance - principalPart;
    schedule.push({
      month: i,
      payment: monthly,
      principal: principalPart,
      interest,
      balance: Math.max(0, balance),
    });
  }

  return { monthly, totalPaid, totalInterest, schedule };
}
