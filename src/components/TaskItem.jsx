import { useEffect, useState } from 'react'

const PRIORITY_LABEL = { high: 'Высокий', medium: 'Средний', low: 'Низкий' }

export default function TaskItem({ task, isEditing, onToggle, onDelete, onEdit, onSaveEdit }) {
  const [editTitle, setEditTitle] = useState(task.title)
  const [editPriority, setEditPriority] = useState(task.priority)

  useEffect(() => {
    if (isEditing) {
      setEditTitle(task.title)
      setEditPriority(task.priority)
    }
  }, [isEditing, task.priority, task.title])

  const handleSave = () => {
    if (!editTitle.trim()) return
    onSaveEdit(task.id, editTitle.trim(), editPriority)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave()
    if (e.key === 'Escape') onEdit(null)
  }

  if (isEditing) {
    return (
      <li className="task-item task-item--editing">
        <input
          className="task-item__edit-input"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
        <select
          className="task-form__select"
          value={editPriority}
          onChange={(e) => setEditPriority(e.target.value)}
        >
          <option value="high">Высокий</option>
          <option value="medium">Средний</option>
          <option value="low">Низкий</option>
        </select>
        <button className="btn btn--success" onClick={handleSave}>Сохранить</button>
        <button className="btn btn--ghost" onClick={() => onEdit(null)}>Отмена</button>
      </li>
    )
  }

  return (
    <li className={`task-item ${task.completed ? 'task-item--done' : ''}`}>
      <input
        className="task-item__checkbox"
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />
      <span className="task-item__title">{task.title}</span>
      <span className={`task-item__priority task-item__priority--${task.priority}`}>
        {PRIORITY_LABEL[task.priority]}
      </span>
      <button className="btn btn--ghost" onClick={() => onEdit(task.id)}>Изменить</button>
      <button className="btn btn--danger" onClick={() => onDelete(task.id)}>Удалить</button>
    </li>
  )
}
