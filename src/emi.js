// Standard reducing-balance EMI formula:
// EMI = P * r * (1 + r)^n / ((1 + r)^n - 1), r = monthly rate, n = months
export function calculateEmi(principal, annualRate, years) {
  const n = Math.round(years * 12);
  const r = annualRate / 12 / 100;
  const emi = r === 0 ? principal / n : (principal * r * (1 + r) ** n) / ((1 + r) ** n - 1);
  const totalRepayment = emi * n;
  const totalInterest = totalRepayment - principal;
  return { emi, totalInterest, totalRepayment, principal };
}

export const LIMITS = {
  amount: { min: 10000, max: 100000000 },
  rate: { min: 1, max: 30 },
  tenure: { min: 1, max: 30 },
};

export function validate({ amount, rate, tenure }) {
  const errors = {};
  const a = Number(amount);
  const r = Number(rate);
  const t = Number(tenure);
  if (amount === '' || !Number.isFinite(a) || a < LIMITS.amount.min || a > LIMITS.amount.max)
    errors.amount = 'Enter an amount between ₹10,000 and ₹10,00,00,000';
  if (rate === '' || !Number.isFinite(r) || r < LIMITS.rate.min || r > LIMITS.rate.max)
    errors.rate = 'Enter a rate between 1% and 30%';
  if (tenure === '' || !Number.isFinite(t) || t < LIMITS.tenure.min || t > LIMITS.tenure.max)
    errors.tenure = 'Enter a tenure between 1 and 30 years';
  return errors;
}

export const formatINR = (value) =>
  Math.round(value).toLocaleString('en-IN', { maximumFractionDigits: 0 });
