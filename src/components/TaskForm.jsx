import { useState } from 'react'

export default function TaskForm({ onAdd, disabled = false }) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('medium')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    Promise.resolve(onAdd(title.trim(), priority)).then((wasAdded) => {
      if (wasAdded) {
        setTitle('')
        setPriority('medium')
      }
    })
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className="task-form__input"
        type="text"
        placeholder="Новая задача..."
        value={title}
        disabled={disabled}
        onChange={(e) => setTitle(e.target.value)}
      />
      <select
        className="task-form__select"
        value={priority}
        disabled={disabled}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="high">Высокий</option>
        <option value="medium">Средний</option>
        <option value="low">Низкий</option>
      </select>
      <button className="btn btn--primary" type="submit" disabled={disabled}>
        Добавить
      </button>
    </form>
  )
}
