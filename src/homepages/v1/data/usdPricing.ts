// Federal Reserve EXCHUS, November 2026 monthly average (CNY per USD).
export const cnyPerUsd = 6.6683;
export const toUsdCents = (cny: number) => Math.round(cny * 100 / cnyPerUsd);
const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
export const formatUsd = (cents: number) => dollars.format(cents / 100);
