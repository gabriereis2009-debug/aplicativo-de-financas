export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  date: string; // ISO Date string YYYY-MM-DD
  category: string;
}

export interface SummaryData {
  totalBalance: number;
  totalIncome: number;
  totalExpense: number;
}
