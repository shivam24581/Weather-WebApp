import React from 'react'
import SearcgBox from './SearcgBox.jsx';
import InfoBox from './InfoBox.jsx';

const WeatherApp = () => {
    const [weatherData, setWeatherData] = React.useState({
        city:"Bhopal",
        description:"overcast clouds",
        feels: 39.8,
        humidity: 68,
        pressure:0o1,
        tMax: 32.8,
        tMin: 27.8,
        temperature:'try again',
    });

    const updateWeatherData = (newinfo) => {
        setWeatherData(newinfo);
    };
  return (
    <div >
      
      <SearcgBox updateinfo={updateWeatherData} />
      <br />
      <InfoBox weatherinfo={weatherData}/>
    </div>
  )
}

export default WeatherApp
