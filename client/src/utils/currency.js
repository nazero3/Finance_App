// Currency utility functions

export const CURRENCIES = {
  USD: { code: 'USD', symbol: '$', name: 'US Dollar' },
  SYP: { code: 'SYP', symbol: 'SYP', name: 'Syrian Pound' }
};

export function formatCurrency(amount, currency = 'USD') {
  const currencyInfo = CURRENCIES[currency] || CURRENCIES.USD;
  const formattedAmount = parseFloat(amount || 0).toFixed(2);
  
  if (currency === 'SYP') {
    return `${formattedAmount} ${currencyInfo.symbol}`;
  }
  return `${currencyInfo.symbol}${formattedAmount}`;
}

export function getCurrencySymbol(currency = 'USD') {
  const currencyInfo = CURRENCIES[currency] || CURRENCIES.USD;
  return currencyInfo.symbol;
}

