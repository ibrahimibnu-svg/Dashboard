import styles from './CityPanel.module.css';

const weatherIcons = {
  sunny: '☀️',
  cloudy: '🌥',
  rainy: '🌧',
  snowy: '❄️',
};

function CityPanel({ data, isCelsius }) {
  return (
    <div className={styles.cityPanel}>
      <h3 className={styles.sectionTitle}>Other Cities</h3>
      <div className={styles.cityList}>
        {data.map((city) => {
          const suhu = isCelsius ? city.suhu : Math.round((city.suhu * 9) / 5 + 32);
          return (
            <div key={city.id} className={styles.cityItem}>
              <div className={styles.cityInfo}>
                <span className={styles.cityName}>{city.kota}</span>
                <span className={styles.condition}>{city.kondisi}</span>
              </div>
              <div className={styles.weatherSummary}>
                <span className={styles.icon}>{weatherIcons[city.ikon]}</span>
                <span className={styles.temp}>
                  {suhu}°{isCelsius ? 'C' : 'F'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CityPanel;