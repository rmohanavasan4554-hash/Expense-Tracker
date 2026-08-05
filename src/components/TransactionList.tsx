import type { Category, Transaction } from "../types";

interface Props {
  transactions: Transaction[];
  categories: Category[];
  currencyFormatter: Intl.NumberFormat;
  onDelete: (id: string) => void;
}

function formatDate(iso: string) {
  const date = new Date(`${iso}T00:00:00`);
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export function TransactionList({ transactions, categories, currencyFormatter, onDelete }: Props) {
  const sorted = [...transactions].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="ledger">
      <h2>Transactions</h2>
      {sorted.length === 0 ? (
        <div className="empty-state">
          Nothing recorded for this month. Add your first entry from the form.
        </div>
      ) : (
        <table className="ledger-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Note</th>
              <th className="num-col">Amount</th>
              <th aria-hidden="true"></th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((t) => {
              const category = categories.find((c) => c.id === t.categoryId);
              return (
                <tr key={t.id}>
                  <td className="num">{formatDate(t.date)}</td>
                  <td>
                    <span className="cat-chip">
                      <span
                        className="swatch"
                        style={{ backgroundColor: category?.color ?? "#999" }}
                      />
                      {category?.name ?? "Uncategorized"}
                    </span>
                  </td>
                  <td>{t.note || "—"}</td>
                  <td className={`num-col num amount-cell ${t.type}`}>
                    {t.type === "expense" ? "-" : "+"}
                    {currencyFormatter.format(t.amount)}
                  </td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => onDelete(t.id)}
                      aria-label={`Delete transaction on ${t.date}`}
                      title="Delete"
                    >
                      ×
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}
