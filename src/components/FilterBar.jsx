const FILTERS = [
  { value: 'all', label: 'Все' },
  { value: 'active', label: 'Активные' },
  { value: 'done', label: 'Выполненные' },
]

export default function FilterBar({ filter, onChange, counts }) {
  return (
    <div className="filter-bar">
      {FILTERS.map(({ value, label }) => (
        <button
          key={value}
          className={`btn ${filter === value ? 'btn--primary' : 'btn--ghost'}`}
          onClick={() => onChange(value)}
        >
          {label} ({counts[value]})
        </button>
      ))}
    </div>
  )
}
