import styles from './StatItem.module.css';

function StatItem({ icon, label, value, unit }) {
  return (
    <div className={styles.statItem}>
      <span className={styles.icon}>{icon}</span>
      <p className={styles.label}>{label}</p>
      <p className={styles.value}>
        {value}
        <span className={styles.unit}>{unit}</span>
      </p>
    </div>
  );
}

export default StatItem;