import { useMemo, useState } from "react";
import { Header } from "./components/Header";
import { TransactionForm } from "./components/TransactionForm";
import { SummaryCards } from "./components/SummaryCards";
import { CategoryBreakdown } from "./components/CategoryBreakdown";
import { TransactionList } from "./components/TransactionList";
import { useTransactions } from "./hooks/useTransactions";

function currentMonthKey() {
  return new Date().toISOString().slice(0, 7);
}

export default function App() {
  const {
    categories,
    addTransaction,
    deleteTransaction,
    addCategory,
    transactionsForMonth,
    summaryForMonth,
    availableMonths,
  } = useTransactions();

  const [selectedMonth, setSelectedMonth] = useState(currentMonthKey());

  const monthTransactions = transactionsForMonth(selectedMonth);
  const summary = summaryForMonth(selectedMonth);

  const currencyFormatter = useMemo(
    () =>
      new Intl.NumberFormat(undefined, {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 2,
      }),
    []
  );

  const months = availableMonths.includes(selectedMonth)
    ? availableMonths
    : [selectedMonth, ...availableMonths];

  return (
    <div className="app">
      <Header months={months} selectedMonth={selectedMonth} onChangeMonth={setSelectedMonth} />

      <div className="layout">
        <TransactionForm
          categories={categories}
          onAdd={addTransaction}
          onAddCategory={addCategory}
        />

        <main>
          <SummaryCards summary={summary} currencyFormatter={currencyFormatter} />
          <CategoryBreakdown
            transactions={monthTransactions}
            categories={categories}
            currencyFormatter={currencyFormatter}
          />
          <TransactionList
            transactions={monthTransactions}
            categories={categories}
            currencyFormatter={currencyFormatter}
            onDelete={deleteTransaction}
          />
        </main>
      </div>
    </div>
  );
}
