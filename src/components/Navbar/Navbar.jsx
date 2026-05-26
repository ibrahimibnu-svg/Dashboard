import styles from './Navbar.module.css';

function Navbar({ isCelsius, onToggle }) {
  return (
    <nav className={styles.navbar}>
      <div className={styles.brand}>
        <span className={styles.icon}>🌤</span>
        <h1 className={styles.title}>Weather App</h1>
      </div>
      <div className={styles.toggleGroup}>
        <button
          className={`${styles.toggleBtn} ${isCelsius ? styles.active : ''}`}
          onClick={() => onToggle(true)}
        >
          °C
        </button>
        <button
          className={`${styles.toggleBtn} ${!isCelsius ? styles.active : ''}`}
          onClick={() => onToggle(false)}
        >
          °F
        </button>
      </div>
    </nav>
  );
}

export default Navbar;