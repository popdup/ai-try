import { useState, useCallback, useEffect } from 'react'
import type { Todo } from '../types/todo'
import { STORAGE_KEY } from '../constants'

const load = (): Todo[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const data = JSON.parse(raw) as unknown[]
    return data.map((item) => ({
      id: Number((item as Todo).id),
      text: String((item as Todo).text),
      done: Boolean((item as Todo).done),
      priority: [1, 2, 3].includes(Number((item as Todo).priority))
        ? (Number((item as Todo).priority) as Todo['priority'])
        : 2,
    }))
  } catch {
    return []
  }
}

const save = (todos: Todo[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(load)

  useEffect(() => {
    save(todos)
  }, [todos])

  const addTodo = useCallback((text: string, priority: Todo['priority']) => {
    const t = text.trim()
    if (!t) return
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: t, done: false, priority },
    ])
  }, [])

  const toggleTodo = useCallback((id: number) => {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    )
  }, [])

  const deleteTodo = useCallback((id: number) => {
    setTodos((prev) => prev.filter((item) => item.id !== id))
  }, [])

  return { todos, addTodo, toggleTodo, deleteTodo }
}
