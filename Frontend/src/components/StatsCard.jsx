import styles from './StatsCard.module.css'

export default function StatsCard({
  label,
  value,
  icon,
  color = 'blue',
  trend
}) {
  return (
    <div className={`${styles.card} ${styles[color]}`}>
      <div className={styles.header}>
        <span className={styles.label}>{label}</span>
        {icon && <span className={styles.icon}>{icon}</span>}
      </div>

      <div className={styles.value}>{value}</div>

      {trend && (
        <div className={styles.trend}>
          {trend}
        </div>
      )}
    </div>
  )
}