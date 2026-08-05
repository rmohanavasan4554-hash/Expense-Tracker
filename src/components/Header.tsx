interface Props {
  months: string[];
  selectedMonth: string;
  onChangeMonth: (month: string) => void;
}

function formatMonthLabel(monthKey: string) {
  const [year, month] = monthKey.split("-").map(Number);
  const date = new Date(year, month - 1, 1);
  return date.toLocaleDateString(undefined, { month: "long", year: "numeric" });
}

export function Header({ months, selectedMonth, onChangeMonth }: Props) {
  return (
    <header className="header">
      <div className="wordmark">
        <h1>Ledger</h1>
        <span>Personal Finance</span>
      </div>
      <select
        className="month-select"
        value={selectedMonth}
        onChange={(e) => onChangeMonth(e.target.value)}
        aria-label="Select month"
      >
        {months.map((m) => (
          <option key={m} value={m}>
            {formatMonthLabel(m)}
          </option>
        ))}
      </select>
    </header>
  );
}
