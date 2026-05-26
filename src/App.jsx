import { useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import Dashboard from './components/Dashboard/Dashboard';
import HeroCard from './components/HeroCard/HeroCard';
import StatGrid from './components/StatGrid/StatGrid';
import HourlyForecast from './components/HourlyForecast/HourlyForecast';
import DailyForecast from './components/DailyForecast/DailyForecast';
import CityPanel from './components/CityPanel/CityPanel';
import weatherData from './data/weatherData';
import forecastData from './data/forecastData';
import hourlyData from './data/hourlyData';
import citiesData from './data/citiesData';
import styles from './App.module.css';

function App() {
  const [isCelsius, setIsCelsius] = useState(true);

  const handleToggle = (celsius) => {
    setIsCelsius(celsius);
  };

  return (
    <div className={styles.app}>
      <Navbar isCelsius={isCelsius} onToggle={handleToggle} />
      <Dashboard>
        <HeroCard data={weatherData} isCelsius={isCelsius} />
        <CityPanel data={citiesData} isCelsius={isCelsius} />
        <StatGrid data={weatherData} />
        <HourlyForecast data={hourlyData} isCelsius={isCelsius} />
        <DailyForecast data={forecastData} isCelsius={isCelsius} />
      </Dashboard>
    </div>
  );
}

export default App;