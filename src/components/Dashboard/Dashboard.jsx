import styles from './Dashboard.module.css';

function Dashboard({ children }) {
  return <main className={styles.dashboard}>{children}</main>;
}

export default Dashboard;