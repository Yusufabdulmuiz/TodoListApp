import { useState, useEffect } from 'react'
import './App.css'

const STORAGE_KEY = 'todoListApp-todos'

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch {
        return []
      }
    }
    return []
  })
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  const addTodo = (e) => {
    e.preventDefault()
    const trimmed = input.trim()
    if (!trimmed) return

    setTodos((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text: trimmed, completed: false },
    ])
    setInput('')
  }

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed))
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const activeCount = todos.filter((todo) => !todo.completed).length
  const completedCount = todos.length - activeCount

  return (
    <div className="app">
      <main className="todo-app">
        <header className="todo-header">
          <h1>Todo List</h1>
          <p>Stay organized, one task at a time.</p>
        </header>

        <form className="todo-form" onSubmit={addTodo}>
          <input
            type="text"
            className="todo-input"
            placeholder="What needs to be done?"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="New todo"
          />
          <button type="submit" className="btn btn-add">
            Add
          </button>
        </form>

        <div className="todo-stats">
          <span>{activeCount} active</span>
          <span>{completedCount} completed</span>
        </div>

        <ul className="todo-list">
          {filteredTodos.length === 0 ? (
            <li className="todo-empty">
              {filter === 'all' && todos.length === 0
                ? 'No todos yet. Add one above!'
                : filter === 'active'
                  ? 'No active todos.'
                  : 'No completed todos.'}
            </li>
          ) : (
            filteredTodos.map((todo) => (
              <li
                key={todo.id}
                className={`todo-item ${todo.completed ? 'completed' : ''}`}
              >
                <label className="todo-checkbox">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                  />
                  <span className="checkmark" />
                </label>
                <span className="todo-text">{todo.text}</span>
                <button
                  type="button"
                  className="btn btn-delete"
                  onClick={() => deleteTodo(todo.id)}
                  aria-label={`Delete "${todo.text}"`}
                >
                  Delete
                </button>
              </li>
            ))
          )}
        </ul>

        <footer className="todo-footer">
          <div className="filter-group" role="group" aria-label="Filter todos">
            <button
              type="button"
              className={`btn btn-filter ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              type="button"
              className={`btn btn-filter ${filter === 'active' ? 'active' : ''}`}
              onClick={() => setFilter('active')}
            >
              Active
            </button>
            <button
              type="button"
              className={`btn btn-filter ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Completed
            </button>
          </div>

          {completedCount > 0 && (
            <button
              type="button"
              className="btn btn-clear"
              onClick={clearCompleted}
            >
              Clear completed
            </button>
          )}
        </footer>
      </main>
    </div>
  )
}

export default App
