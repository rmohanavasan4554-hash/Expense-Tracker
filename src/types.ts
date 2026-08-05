export type TransactionType = "income" | "expense";

export interface Category {
  id: string;
  name: string;
  color: string;
  type: TransactionType;
}

export interface Transaction {
  id: string;
  date: string; // ISO date string, e.g. "2026-08-03"
  amount: number; // always positive; sign derived from `type`
  type: TransactionType;
  categoryId: string;
  note: string;
}

export interface MonthlySummary {
  income: number;
  expenses: number;
  net: number;
}
