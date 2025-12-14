import { convertToIBAN } from './iban';

export interface SPAYDData {
  account: string;
  amount?: string;
  currency: string;
  message?: string;
  vs?: string;
  ss?: string;
  ks?: string;
  dueDate?: string;
}

export const generateSPAYD = (data: SPAYDData): string => {
  const iban = convertToIBAN(data.account);

  let spayd = 'SPD*1.0';
  spayd += `*ACC:${iban}`;

  if (data.amount) {
    spayd += `*AM:${parseFloat(data.amount).toFixed(2)}`;
  }

  spayd += `*CC:${data.currency}`;

  if (data.message) {
    spayd += `*MSG:${encodeURIComponent(data.message)}`;
  }

  if (data.vs) {
    spayd += `*X-VS:${data.vs}`;
  }

  if (data.ss) {
    spayd += `*X-SS:${data.ss}`;
  }

  if (data.ks) {
    spayd += `*X-KS:${data.ks}`;
  }

  if (data.dueDate) {
    const date = new Date(data.dueDate).toISOString().split('T')[0];
    spayd += `*DT:${date}`;
  }

  return spayd;
};