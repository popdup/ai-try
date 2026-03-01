import styles from './EmptyState.module.css'

interface EmptyStateProps {
  visible: boolean
}

export function EmptyState({ visible }: EmptyStateProps) {
  if (!visible) return null
  return (
    <p className={styles.empty}>
      暂无任务，在上方输入并添加
    </p>
  )
}
