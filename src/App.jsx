import { useEffect, useState } from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import { createTodo, deleteTodo, getTodos, updateTodo } from './api/todosApi'
import TasksPage from './pages/TasksPage'
import StatsPage from './pages/StatsPage'
import './App.css'

function normalizeTodo(todo) {
  return {
    id: todo.id,
    title: todo.title ?? todo.todo ?? '',
    completed: Boolean(todo.completed),
    priority: todo.priority ?? 'medium',
  }
}

export default function App() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [editingTodoId, setEditingTodoId] = useState(null)

  const loadTodos = async () => {
    setLoading(true)
    setError('')

    try {
      const data = await getTodos()
      setTodos(data.todos.map(normalizeTodo))
    } catch {
      setError('Не удалось загрузить задачи. Попробуйте еще раз.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTodos()
  }, [])

  const addTask = async (title, priority) => {
    try {
      setError('')
      const createdTodo = await createTodo({
        todo: title,
        completed: false,
        userId: 1,
        priority,
      })

      setTodos((currentTodos) => [...currentTodos, normalizeTodo(createdTodo)])
      return true
    } catch {
      setError('Не удалось добавить задачу.')
      return false
    }
  }

  const deleteTask = async (id) => {
    try {
      setError('')
      await deleteTodo(id)
      setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id))

      if (editingTodoId === id) {
        setEditingTodoId(null)
      }
    } catch {
      setError('Не удалось удалить задачу.')
    }
  }

  const toggleTask = async (id) => {
    const currentTodo = todos.find((todo) => todo.id === id)

    if (!currentTodo) {
      return
    }

    try {
      setError('')
      const updatedTodo = await updateTodo(id, {
        completed: !currentTodo.completed,
      })

      setTodos((currentTodos) =>
        currentTodos.map((todo) =>
          todo.id === id
            ? {
                ...todo,
                completed: Boolean(updatedTodo.completed),
              }
            : todo
        )
      )
    } catch {
      setError('Не удалось обновить статус задачи.')
    }
  }

  const saveEdit = async (id, newTitle, newPriority) => {
    try {
      setError('')
      const currentTodo = todos.find((todo) => todo.id === id)
      const updatedTodo = await updateTodo(id, {
        todo: newTitle,
        completed: currentTodo?.completed ?? false,
        priority: newPriority,
      })

      setTodos((currentTodos) =>
        currentTodos.map((todo) =>
          todo.id === id
            ? {
                ...todo,
                title: updatedTodo.todo ?? newTitle,
                priority: newPriority,
              }
            : todo
        )
      )
      setEditingTodoId(null)
    } catch {
      setError('Не удалось сохранить изменения задачи.')
    }
  }

  return (
    <div className="app">
      <h1 className="app-title">Task Manager</h1>
      <nav className="app-nav">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `app-nav__link ${isActive ? 'app-nav__link--active' : ''}`
          }
        >
          Задачи
        </NavLink>
        <NavLink
          to="/stats"
          className={({ isActive }) =>
            `app-nav__link ${isActive ? 'app-nav__link--active' : ''}`
          }
        >
          Статистика
        </NavLink>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <TasksPage
              todos={todos}
              loading={loading}
              error={error}
              onRetry={loadTodos}
              onAddTodo={addTask}
              onToggleTodo={toggleTask}
              onDeleteTodo={deleteTask}
              onStartEdit={setEditingTodoId}
              onSaveEdit={saveEdit}
              filter={filter}
              onFilterChange={setFilter}
              search={search}
              onSearchChange={setSearch}
              editingTodoId={editingTodoId}
            />
          }
        />
        <Route path="/stats" element={<StatsPage todos={todos} />} />
      </Routes>
    </div>
  )
}
