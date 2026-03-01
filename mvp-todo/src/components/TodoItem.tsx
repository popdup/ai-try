import type { Todo } from '../types/todo'
import { PRIORITY_LABELS } from '../constants'
import styles from './TodoItem.module.css'

interface TodoItemProps {
  item: Todo
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

export function TodoItem({ item, onToggle, onDelete }: TodoItemProps) {
  const p = item.priority
  return (
    <li
      className={`${styles.item} ${styles[`priority${p}`]} ${item.done ? styles.done : ''}`}
      data-id={item.id}
    >
      <button
        type="button"
        className={styles.check}
        onClick={() => onToggle(item.id)}
        aria-label="切换完成"
      />
      <span className={`${styles.priorityTag} ${styles[`p${p}`]}`}>
        {PRIORITY_LABELS[p]}
      </span>
      <span className={styles.text}>{item.text}</span>
      <button
        type="button"
        className={styles.deleteBtn}
        onClick={() => onDelete(item.id)}
        aria-label="删除"
      >
        ×
      </button>
    </li>
  )
}
