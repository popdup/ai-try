/** 优先级：1 低 2 中 3 高 */
export type Priority = 1 | 2 | 3

/** 筛选：全部 / 未完成 / 已完成 */
export type FilterKind = 'all' | 'active' | 'done'

export interface Todo {
  id: number
  text: string
  done: boolean
  priority: Priority
}
