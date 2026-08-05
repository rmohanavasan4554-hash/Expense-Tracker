import { useMemo } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { DEFAULT_CATEGORIES } from "../defaultCategories";
import type { Category, MonthlySummary, Transaction, TransactionType } from "../types";

function makeId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function useTransactions() {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>(
    "ledger:transactions",
    []
  );
  const [categories, setCategories] = useLocalStorage<Category[]>(
    "ledger:categories",
    DEFAULT_CATEGORIES
  );

  function addTransaction(input: Omit<Transaction, "id">) {
    setTransactions((prev) => [{ ...input, id: makeId() }, ...prev]);
  }

  function deleteTransaction(id: string) {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }

  function addCategory(name: string, type: TransactionType, color: string) {
    const category: Category = { id: `cat-${makeId()}`, name, type, color };
    setCategories((prev) => [...prev, category]);
    return category;
  }

  function transactionsForMonth(monthKey: string) {
    return transactions.filter((t) => t.date.startsWith(monthKey));
  }

  function summaryForMonth(monthKey: string): MonthlySummary {
    const monthTx = transactionsForMonth(monthKey);
    const income = monthTx
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);
    const expenses = monthTx
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);
    return { income, expenses, net: income - expenses };
  }

  const availableMonths = useMemo(() => {
    const keys = new Set(transactions.map((t) => t.date.slice(0, 7)));
    const current = new Date().toISOString().slice(0, 7);
    keys.add(current);
    return Array.from(keys).sort().reverse();
  }, [transactions]);

  return {
    transactions,
    categories,
    addTransaction,
    deleteTransaction,
    addCategory,
    transactionsForMonth,
    summaryForMonth,
    availableMonths,
  };
}
