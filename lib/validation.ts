export const validateAccountNumber = (account: string): boolean => {
  // Formát: předčíslí-číslo/kód banky, např. "123456-0123456789/0800"
  const regex = /^\d{1,6}-\d{1,10}\/\d{4}$/;
  return regex.test(account);
};

export const validateAmount = (amount: string): boolean => {
  if (!amount) return true; // volitelné
  const num = parseFloat(amount);
  return !isNaN(num) && num > 0;
};

export const validateCurrency = (currency: string): boolean => {
  return ['CZK', 'EUR', 'USD'].includes(currency);
};

export const validateDate = (date: string): boolean => {
  if (!date) return true; // volitelné
  const d = new Date(date);
  return d instanceof Date && !isNaN(d.getTime());
};