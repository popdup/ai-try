import type { FilterKind } from '../types/todo'
import styles from './TodoFilters.module.css'

const FILTERS: { value: FilterKind; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'active', label: '未完成' },
  { value: 'done', label: '已完成' },
]

interface TodoFiltersProps {
  value: FilterKind
  onChange: (filter: FilterKind) => void
}

export function TodoFilters({ value, onChange }: TodoFiltersProps) {
  return (
    <div className={styles.filters}>
      {FILTERS.map(({ value: v, label }) => (
        <button
          key={v}
          type="button"
          className={`${styles.filterBtn} ${value === v ? styles.active : ''}`}
          data-filter={v}
          onClick={() => onChange(v)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
