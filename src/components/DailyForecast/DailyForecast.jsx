import styles from './DailyForecast.module.css';

const weatherIcons = {
  sunny: '☀️',
  cloudy: '🌥',
  rainy: '🌧',
  snowy: '❄️',
};

function DailyForecast({ data, isCelsius }) {
  return (
    <div className={styles.dailyForecast}>
      <h3 className={styles.sectionTitle}>5-Day Forecast</h3>
      <div className={styles.dailyList}>
        {data.map((item) => {
          const maxTemp = isCelsius ? item.suhuMax : Math.round((item.suhuMax * 9) / 5 + 32);
          const minTemp = isCelsius ? item.suhuMin : Math.round((item.suhuMin * 9) / 5 + 32);
          return (
            <div key={item.id} className={styles.dailyItem}>
              <span className={styles.day}>{item.hari}</span>
              <span className={styles.icon}>{weatherIcons[item.ikon]}</span>
              <div className={styles.tempRange}>
                <span className={styles.maxTemp}>{maxTemp}°</span>
                <span className={styles.separator}>/</span>
                <span className={styles.minTemp}>{minTemp}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default DailyForecast;