import StatItem from './StatItem';
import styles from './StatGrid.module.css';

function StatGrid({ data }) {
  const windSpeed = data.angin;
  const visibility = data.visibility;

  return (
    <div className={styles.statGrid}>
      <StatItem icon="💧" label="Humidity" value={data.kelembapan} unit="%" />
      <StatItem icon="🌬" label="Wind Speed" value={windSpeed} unit=" km/h" />
      <StatItem icon="🌡" label="Pressure" value={data.tekanan} unit=" hPa" />
      <StatItem icon="👁" label="Visibility" value={visibility} unit=" km" />
      <StatItem icon="☀️" label="UV Index" value={data.uvIndex} unit="" />
      <StatItem icon="💨" label="Dew Point" value={data.dewPoint} unit="°" />
    </div>
  );
}

export default StatGrid;