import type { Category, Transaction } from "../types";

interface Props {
  transactions: Transaction[];
  categories: Category[];
  currencyFormatter: Intl.NumberFormat;
}

export function CategoryBreakdown({ transactions, categories, currencyFormatter }: Props) {
  const expenseTx = transactions.filter((t) => t.type === "expense");
  const totals = new Map<string, number>();
  for (const t of expenseTx) {
    totals.set(t.categoryId, (totals.get(t.categoryId) ?? 0) + t.amount);
  }

  const rows = Array.from(totals.entries())
    .map(([categoryId, total]) => ({
      category: categories.find((c) => c.id === categoryId),
      total,
    }))
    .filter((r) => r.category)
    .sort((a, b) => b.total - a.total);

  const maxTotal = rows[0]?.total ?? 0;

  return (
    <div className="breakdown">
      <h2>Spending by category</h2>
      {rows.length === 0 ? (
        <p className="empty-note">No expenses recorded for this month yet.</p>
      ) : (
        rows.map(({ category, total }) => (
          <div className="bar-row" key={category!.id}>
            <div className="cat-name">
              <span className="swatch" style={{ backgroundColor: category!.color }} />
              {category!.name}
            </div>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{
                  width: `${maxTotal ? (total / maxTotal) * 100 : 0}%`,
                  backgroundColor: category!.color,
                }}
              />
            </div>
            <div className="bar-amount num">{currencyFormatter.format(total)}</div>
          </div>
        ))
      )}
    </div>
  );
}
