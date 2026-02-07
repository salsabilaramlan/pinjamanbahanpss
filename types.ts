export interface Borrower {
  name: string;
  ic: string;
  type?: string; // New field for 'Guru' or 'Guru Praktikum'
}

export interface InventoryItem {
  name: string;
  code: string;
}

export interface Transaction {
  id: number;
  date: string;
  time: string;
  name: string;
  type: string; // This stores 'Guru' or 'Guru Praktikum'
  item: string;
  code: string;
  ic: string;
  status: 'active' | 'returned';
  returnDate: string;
}

export interface SheetDataResponse {
  result: string;
  borrowers: Borrower[];
  inventory: InventoryItem[];
}

export interface TransactionResponse {
  result: string;
  transactions: Transaction[];
}

export enum AppTab {
  LOAN = 'loan',
  ANALYSIS = 'analysis',
  ADMIN = 'admin'
}

export interface SyncStatus {
  state: 'idle' | 'syncing' | 'connected' | 'error';
  lastUpdated: Date | null;
}