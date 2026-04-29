export default function StatsPage({ todos }) {
  const total = todos.length
  const completed = todos.filter((todo) => todo.completed).length
  const active = total - completed
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100)

  return (
    <section className="page-section">
      <div className="stats-card">
        <h2 className="stats-card__title">Статистика задач</h2>

        <div className="stats-grid">
          <div className="stats-item">
            <span className="stats-item__label">Всего задач</span>
            <strong className="stats-item__value">{total}</strong>
          </div>
          <div className="stats-item">
            <span className="stats-item__label">Выполнено</span>
            <strong className="stats-item__value">{completed}</strong>
          </div>
          <div className="stats-item">
            <span className="stats-item__label">Невыполнено</span>
            <strong className="stats-item__value">{active}</strong>
          </div>
          <div className="stats-item">
            <span className="stats-item__label">Прогресс</span>
            <strong className="stats-item__value">{progress}%</strong>
          </div>
        </div>

        <div className="progress">
          <div
            className="progress__bar"
            style={{ width: `${progress}%` }}
            aria-label={`Выполнено ${progress}% задач`}
          />
        </div>
      </div>
    </section>
  )
}
