'use client'

import { useState, useEffect } from 'react'
import styles from './page.module.css'

interface Todo {
  id: number
  text: string
  completed: boolean
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [inputValue, setInputValue] = useState('')
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')

  useEffect(() => {
    const saved = localStorage.getItem('todos')
    if (saved) {
      setTodos(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault()
    if (inputValue.trim() === '') return

    const newTodo: Todo = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false,
    }

    setTodos([...todos, newTodo])
    setInputValue('')
  }

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed))
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const activeTodosCount = todos.filter((todo) => !todo.completed).length

  return (
    <div className={styles.container}>
      <div className={styles.todoApp}>
        <h1 className={styles.title}>My Tasks</h1>

        <form onSubmit={addTodo} className={styles.inputForm}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="What needs to be done?"
            className={styles.input}
          />
          <button type="submit" className={styles.addButton}>
            Add
          </button>
        </form>

        <div className={styles.filterButtons}>
          <button
            className={filter === 'all' ? styles.filterActive : styles.filterButton}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            className={filter === 'active' ? styles.filterActive : styles.filterButton}
            onClick={() => setFilter('active')}
          >
            Active
          </button>
          <button
            className={filter === 'completed' ? styles.filterActive : styles.filterButton}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>

        <ul className={styles.todoList}>
          {filteredTodos.map((todo) => (
            <li key={todo.id} className={styles.todoItem}>
              <div className={styles.todoContent}>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className={styles.checkbox}
                />
                <span
                  className={todo.completed ? styles.completedText : styles.todoText}
                  onClick={() => toggleTodo(todo.id)}
                >
                  {todo.text}
                </span>
              </div>
              <button
                onClick={() => deleteTodo(todo.id)}
                className={styles.deleteButton}
              >
                ×
              </button>
            </li>
          ))}
        </ul>

        {todos.length > 0 && (
          <div className={styles.footer}>
            <span className={styles.count}>
              {activeTodosCount} {activeTodosCount === 1 ? 'item' : 'items'} left
            </span>
            {todos.some((todo) => todo.completed) && (
              <button onClick={clearCompleted} className={styles.clearButton}>
                Clear completed
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
