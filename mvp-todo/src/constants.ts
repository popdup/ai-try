import type { Priority } from './types/todo'

export const STORAGE_KEY = 'todo-list'

export const PRIORITY_LABELS: Record<Priority, string> = {
  1: '低',
  2: '中',
  3: '高',
}
