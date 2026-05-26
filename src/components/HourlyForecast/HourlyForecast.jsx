import styles from './HourlyForecast.module.css';

const weatherIcons = {
  sunny: '☀️',
  cloudy: '🌥',
  rainy: '🌧',
  snowy: '❄️',
};

function HourlyForecast({ data, isCelsius }) {
  return (
    <div className={styles.hourlyForecast}>
      <h3 className={styles.sectionTitle}>Hourly Forecast</h3>
      <div className={styles.hourlyList}>
        {data.map((item) => {
          const suhu = isCelsius ? item.suhu : Math.round((item.suhu * 9) / 5 + 32);
          return (
            <div key={item.id} className={styles.hourlyItem}>
              <span className={styles.time}>{item.jam}</span>
              <span className={styles.icon}>{weatherIcons[item.ikon]}</span>
              <span className={styles.temp}>
                {suhu}°{isCelsius ? 'C' : 'F'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default HourlyForecast;