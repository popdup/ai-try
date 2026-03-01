import { useRef } from 'react'
import type { Priority } from '../types/todo'
import { PRIORITY_LABELS } from '../constants'
import styles from './TodoInput.module.css'

const PRIORITIES: Priority[] = [1, 2, 3]

interface TodoInputProps {
  priority: Priority
  onPriorityChange: (p: Priority) => void
  onAdd: (text: string, priority: Priority) => void
}

export function TodoInput({
  priority,
  onPriorityChange,
  onAdd,
}: TodoInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = () => {
    const value = inputRef.current?.value ?? ''
    onAdd(value, priority)
    inputRef.current!.value = ''
    inputRef.current?.focus()
  }

  return (
    <>
      <div className={styles.inputRow}>
        <input
          ref={inputRef}
          type="text"
          placeholder="输入新任务..."
          autoComplete="off"
          enterKeyHint="done"
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
        />
        <button type="button" className={styles.addBtn} onClick={handleSubmit}>
          添加
        </button>
      </div>
      <div className={styles.priorityRow}>
        <span>优先级：</span>
        <div className={styles.priorityOptions}>
          {PRIORITIES.map((p) => (
            <button
              key={p}
              type="button"
              className={`${styles.priorityOpt} ${priority === p ? styles.active : ''} ${styles[`p${p}`]}`}
              data-p={p}
              title={PRIORITY_LABELS[p]}
              onClick={() => onPriorityChange(p)}
            >
              {PRIORITY_LABELS[p]}
            </button>
          ))}
        </div>
      </div>
    </>
  )
}
