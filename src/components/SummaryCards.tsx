import type { MonthlySummary } from "../types";

interface Props {
  summary: MonthlySummary;
  currencyFormatter: Intl.NumberFormat;
}

export function SummaryCards({ summary, currencyFormatter }: Props) {
  const netPositive = summary.net >= 0;

  return (
    <div className="summary-row">
      <div className="stub income">
        <div className="label">Income</div>
        <div className="amount num">{currencyFormatter.format(summary.income)}</div>
      </div>
      <div className="stub expense">
        <div className="label">Expenses</div>
        <div className="amount num">{currencyFormatter.format(summary.expenses)}</div>
      </div>
      <div className="stub net">
        <div className="label">Net</div>
        <div className={`amount num ${netPositive ? "positive" : "negative"}`}>
          {netPositive ? "" : "-"}
          {currencyFormatter.format(Math.abs(summary.net))}
        </div>
      </div>
    </div>
  );
}
