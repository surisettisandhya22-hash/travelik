export const CURRENCIES = {
  USD: { code: 'USD', symbol: '$', rate: 1 },
  INR: { code: 'INR', symbol: '₹', rate: 84 },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92 }
};

export function formatPrice(usdAmount, currencyCode = 'USD') {
  const cfg = CURRENCIES[currencyCode] || CURRENCIES.USD;
  const converted = Math.round(usdAmount * cfg.rate);
  if (cfg.code === 'INR') {
    return `${cfg.symbol}${converted.toLocaleString('en-IN')}`;
  }
  return `${cfg.symbol}${converted.toLocaleString('en-US')}`;
}
