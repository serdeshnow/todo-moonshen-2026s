export default function SearchBar({ value, onChange }) {
  return (
    <input
      className="search-bar"
      type="text"
      placeholder="Поиск задач..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}
