export const convertToIBAN = (account: string): string => {
  // Očekává formát: předčíslí-číslo/kód banky
  const parts = account.split('/');
  if (parts.length !== 2) throw new Error('Neplatný formát čísla účtu');

  const bankCode = parts[1];
  const accountParts = parts[0].split('-');
  const prefix = accountParts[0].padStart(6, '0');
  const number = accountParts[1].padStart(10, '0');

  const bban = bankCode + prefix + number;
  const countryCode = 'CZ';

  // Vypočítat kontrolní číslice
  const ibanForCheck = bban + countryCode + '00';
  const numericIBAN = ibanForCheck.split('').map(char => {
    const code = char.charCodeAt(0);
    return code >= 65 && code <= 90 ? (code - 55).toString() : char;
  }).join('');

  const checksum = (98 - Number(BigInt(numericIBAN) % BigInt(97))).toString().padStart(2, '0');

  return countryCode + checksum + bban;
};