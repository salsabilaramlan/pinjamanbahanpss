import { GOOGLE_SCRIPT_URL } from '../constants';
import { SheetDataResponse, TransactionResponse, Transaction } from '../types';

const timestamp = () => new Date().getTime();

export const fetchLists = async (): Promise<SheetDataResponse> => {
  const response = await fetch(`${GOOGLE_SCRIPT_URL}?action=getLists&_=${timestamp()}`, {
    method: 'GET',
    redirect: 'follow'
  });
  if (!response.ok) throw new Error('Network response was not ok');
  return response.json();
};

export const fetchTransactions = async (): Promise<TransactionResponse> => {
  const response = await fetch(`${GOOGLE_SCRIPT_URL}?action=getTransactions&_=${timestamp()}`, {
    method: 'GET',
    redirect: 'follow'
  });
  if (!response.ok) throw new Error('Network response was not ok');
  return response.json();
};

export const addTransaction = async (record: Partial<Transaction>): Promise<void> => {
  // Google Apps Script doPost with 'no-cors' returns an opaque response.
  // We cannot read the JSON result, but if it doesn't throw, we assume it reached the server.
  await fetch(`${GOOGLE_SCRIPT_URL}?action=add&_=${timestamp()}`, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(record)
  });
};