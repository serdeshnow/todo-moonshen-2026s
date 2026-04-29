import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import FilterBar from "../components/FilterBar";
import SearchBar from "../components/SearchBar";

export default function TasksPage({
  todos,
  loading,
  error,
  onRetry,
  onAddTodo,
  onToggleTodo,
  onDeleteTodo,
  onStartEdit,
  onSaveEdit,
  filter,
  onFilterChange,
  search,
  onSearchChange,
  editingTodoId,
}) {
  const filteredTodos = todos
    .filter((todo) => {
      if (filter === "active") return !todo.completed;
      if (filter === "done") return todo.completed;
      return true;
    })
    .filter((todo) => todo.title.toLowerCase().includes(search.toLowerCase()));

  const sortedTodos = [...filteredTodos].sort((a, b) => b.id - a.id);

  const counts = {
    all: todos.length,
    active: todos.filter((todo) => !todo.completed).length,
    done: todos.filter((todo) => todo.completed).length,
  };

  return (
    <section className="page-section">
      <TaskForm onAdd={onAddTodo} disabled={loading} />

      <div className="controls">
        <SearchBar value={search} onChange={onSearchChange} />
        <FilterBar filter={filter} onChange={onFilterChange} counts={counts} />
      </div>

      {loading ? <p className="status-message">Загрузка задач...</p> : null}

      {error ? (
        <div className="status-message status-message--error">
          <p>{error}</p>
          <button className="btn btn--ghost" onClick={onRetry}>
            Повторить
          </button>
        </div>
      ) : null}

      {!loading && !error ? (
        <TaskList
          tasks={sortedTodos}
          editingTask={editingTodoId}
          onToggle={onToggleTodo}
          onDelete={onDeleteTodo}
          onEdit={onStartEdit}
          onSaveEdit={onSaveEdit}
        />
      ) : null}
    </section>
  );
}
