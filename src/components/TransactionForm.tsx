import { useState } from "react";
import type { Category, TransactionType } from "../types";

interface Props {
  categories: Category[];
  onAdd: (input: {
    date: string;
    amount: number;
    type: TransactionType;
    categoryId: string;
    note: string;
  }) => void;
  onAddCategory: (name: string, type: TransactionType, color: string) => Category;
}

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

const NEW_CATEGORY_COLORS = ["#2F5D50", "#A23B2E", "#B08D3E", "#6B9B6E", "#8C4433"];

export function TransactionForm({ categories, onAdd, onAddCategory }: Props) {
  const [type, setType] = useState<TransactionType>("expense");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(todayIso());
  const [note, setNote] = useState("");
  const [showNewCategory, setShowNewCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");

  const relevantCategories = categories.filter((c) => c.type === type);
  const [categoryId, setCategoryId] = useState(relevantCategories[0]?.id ?? "");

  function handleTypeChange(nextType: TransactionType) {
    setType(nextType);
    const first = categories.find((c) => c.type === nextType);
    setCategoryId(first?.id ?? "");
  }

  function handleAddCategory() {
    const name = newCategoryName.trim();
    if (!name) return;
    const color = NEW_CATEGORY_COLORS[categories.length % NEW_CATEGORY_COLORS.length];
    const created = onAddCategory(name, type, color);
    setCategoryId(created.id);
    setNewCategoryName("");
    setShowNewCategory(false);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = parseFloat(amount);
    if (!parsed || parsed <= 0 || !categoryId || !date) return;
    onAdd({ date, amount: parsed, type, categoryId, note: note.trim() });
    setAmount("");
    setNote("");
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>New Entry</h2>
      <p className="hint">Record income or an expense in the ledger.</p>

      <div className="field">
        <label>Type</label>
        <div className="type-toggle">
          <button
            type="button"
            data-type="income"
            className={type === "income" ? "active" : ""}
            onClick={() => handleTypeChange("income")}
          >
            Income
          </button>
          <button
            type="button"
            data-type="expense"
            className={type === "expense" ? "active" : ""}
            onClick={() => handleTypeChange("expense")}
          >
            Expense
          </button>
        </div>
      </div>

      <div className="field">
        <label htmlFor="amount">Amount</label>
        <input
          id="amount"
          className="num-input"
          type="number"
          inputMode="decimal"
          step="0.01"
          min="0"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </div>

      <div className="field">
        <label htmlFor="date">Date</label>
        <input
          id="date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </div>

      <div className="field">
        <label htmlFor="category">Category</label>
        <select
          id="category"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
        >
          {relevantCategories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {!showNewCategory ? (
        <button
          type="button"
          className="new-category-toggle"
          onClick={() => setShowNewCategory(true)}
        >
          + Add a category
        </button>
      ) : (
        <div className="field">
          <label htmlFor="new-category">New category name</label>
          <input
            id="new-category"
            type="text"
            placeholder="e.g. Travel"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddCategory();
              }
            }}
          />
          <button type="button" className="new-category-toggle" onClick={handleAddCategory}>
            Save category
          </button>
        </div>
      )}

      <div className="field">
        <label htmlFor="note">Note (optional)</label>
        <input
          id="note"
          type="text"
          placeholder="What was this for?"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>

      <button type="submit" className="submit-btn">
        Add to ledger
      </button>
    </form>
  );
}
