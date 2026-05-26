import styles from './HeroCard.module.css';

const weatherIcons = {
  sunny: '☀️',
  cloudy: '🌥',
  rainy: '🌧',
  snowy: '❄️',
};

function HeroCard({ data, isCelsius }) {
  const suhu = isCelsius ? data.suhu : Math.round((data.suhu * 9) / 5 + 32);
  const today = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const dateStr = today.toLocaleDateString('id-ID', options);

  return (
    <div className={styles.heroCard}>
      <div className={styles.location}>
        <h2 className={styles.cityName}>{data.kota}</h2>
        <p className={styles.country}>{data.negara}</p>
      </div>
      <div className={styles.weatherInfo}>
        <span className={styles.mainIcon}>{weatherIcons[data.ikon]}</span>
        <div className={styles.tempContainer}>
          <span className={styles.temperature}>{suhu}°</span>
          <span className={styles.unit}>{isCelsius ? 'C' : 'F'}</span>
        </div>
        <p className={styles.condition}>{data.kondisi}</p>
      </div>
      <div className={styles.dateInfo}>
        <p className={styles.date}>{dateStr}</p>
      </div>
    </div>
  );
}

export default HeroCard;