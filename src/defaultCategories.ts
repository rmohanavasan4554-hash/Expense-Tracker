import type { Category } from "./types";

export const DEFAULT_CATEGORIES: Category[] = [
  { id: "cat-salary", name: "Salary", color: "#3F7D58", type: "income" },
  { id: "cat-freelance", name: "Freelance", color: "#6B9B6E", type: "income" },
  { id: "cat-other-income", name: "Other Income", color: "#8FB39A", type: "income" },
  { id: "cat-groceries", name: "Groceries", color: "#A23B2E", type: "expense" },
  { id: "cat-rent", name: "Rent", color: "#7A2E24", type: "expense" },
  { id: "cat-transport", name: "Transport", color: "#B8593F", type: "expense" },
  { id: "cat-dining", name: "Dining Out", color: "#C46A4A", type: "expense" },
  { id: "cat-utilities", name: "Utilities", color: "#8C4433", type: "expense" },
  { id: "cat-entertainment", name: "Entertainment", color: "#D08260", type: "expense" },
  { id: "cat-other-expense", name: "Other", color: "#9C5A4C", type: "expense" },
];
