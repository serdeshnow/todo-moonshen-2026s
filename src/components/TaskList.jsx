import TaskItem from './TaskItem'

export default function TaskList({ tasks, editingTask, onToggle, onDelete, onEdit, onSaveEdit }) {
  if (tasks.length === 0) {
    return <p className="empty-message">Задачи не найдены</p>
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          isEditing={editingTask === task.id}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
          onSaveEdit={onSaveEdit}
        />
      ))}
    </ul>
  )
}
