import { useState, useMemo } from 'react'
import type { FilterKind, Priority } from '../types/todo'
import { useTodos } from '../hooks/useTodos'
import { TodoInput } from './TodoInput'
import { TodoFilters } from './TodoFilters'
import { TodoList } from './TodoList'
import { EmptyState } from './EmptyState'
import { Stats } from './Stats'
import styles from './TodoApp.module.css'

export function TodoApp() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos()
  const [filter, setFilter] = useState<FilterKind>('all')
  const [priority, setPriority] = useState<Priority>(2)

  const filtered = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.done)
    if (filter === 'done') return todos.filter((t) => t.done)
    return todos
  }, [todos, filter])

  const activeCount = todos.filter((t) => !t.done).length
  const doneCount = todos.filter((t) => t.done).length

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>待办事项</h1>
      <p className={styles.subtitle}>
        添加任务，完成后勾选，数据会保存在本地
      </p>

      <TodoInput
        priority={priority}
        onPriorityChange={setPriority}
        onAdd={addTodo}
      />

      <TodoFilters value={filter} onChange={setFilter} />

      <EmptyState visible={filtered.length === 0} />

      <TodoList
        items={filtered}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />

      <Stats total={todos.length} active={activeCount} done={doneCount} />
    </div>
  )
}
