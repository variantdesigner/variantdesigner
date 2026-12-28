/* VariantDesigner Finance Calculators — pure calculation functions, INR. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Finance = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function nonnegative(n, name) {
    if (!Number.isFinite(n) || n < 0) throw new RangeError(name + ' must be a finite, non-negative number.');
    return n;
  }
  function months(n) {
    nonnegative(n, 'Months');
    if (!Number.isInteger(n) || n < 1 || n > 600) throw new RangeError('Months must be a whole number from 1 to 600.');
    return n;
  }
  function rate(p) {
    nonnegative(p, 'Annual rate');
    if (p > 100) throw new RangeError('Annual rate must be between 0 and 100%.');
    return p / 1200;
  }
  function annuity(r, n) { return r === 0 ? n : Math.expm1(n * Math.log1p(r)) / r; }
  function sip(payment, annualRate, durationMonths) {
    nonnegative(payment, 'Monthly contribution'); const n = months(durationMonths), r = rate(annualRate);
    const invested = payment * n, total = payment * annuity(r, n);
    return { invested, growth: Math.max(0, total - invested), total };
  }
  function lumpsum(principal, annualRate, durationMonths) {
    nonnegative(principal, 'Principal'); const n = months(durationMonths), r = rate(annualRate);
    const total = principal * Math.exp(n * Math.log1p(r));
    return { invested: principal, growth: Math.max(0, total - principal), total };
  }
  function emi(principal, annualRate, durationMonths) {
    nonnegative(principal, 'Loan amount'); const n = months(durationMonths), r = rate(annualRate);
    const payment = r === 0 ? principal / n : principal * r / -Math.expm1(-n * Math.log1p(r));
    return { payment, principal, interest: Math.max(0, payment * n - principal), total: payment * n };
  }
  function savingsGoal(target, existing, annualRate, durationMonths) {
    nonnegative(target, 'Target'); nonnegative(existing, 'Current savings'); const n = months(durationMonths), r = rate(annualRate);
    const existingFuture = existing * Math.exp(n * Math.log1p(r));
    const monthly = Math.max(0, (target - existingFuture) / annuity(r, n));
    const contributed = monthly * n, projected = existingFuture + monthly * annuity(r, n);
    return { monthly, contributed, existing, projected, growth: Math.max(0, projected - existing - contributed) };
  }
  function inflation(amount, annualInflation, years) {
    nonnegative(amount, 'Amount'); nonnegative(annualInflation, 'Inflation'); nonnegative(years, 'Years');
    if (annualInflation > 100 || years > 50) throw new RangeError('Inflation and years exceed supported limits.');
    const factor = Math.exp(years * Math.log1p(annualInflation / 100));
    return { today: amount, futureCost: amount * factor, purchasingPower: amount / factor, extra: amount * (factor - 1) };
  }
  function reserve(monthlyExpenses, monthsCovered, existing) {
    nonnegative(monthlyExpenses, 'Monthly expenses'); nonnegative(existing, 'Existing reserve');
    if (!Number.isInteger(monthsCovered) || monthsCovered < 1 || monthsCovered > 36) throw new RangeError('Choose 1–36 months of coverage.');
    const target = monthlyExpenses * monthsCovered;
    return { target, saved: Math.min(target, existing), gap: Math.max(0, target - existing), excess: Math.max(0, existing - target) };
  }
  return Object.freeze({ sip, lumpsum, emi, savingsGoal, inflation, reserve });
});
