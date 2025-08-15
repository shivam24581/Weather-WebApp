import React from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';
import './InfoBox.css';


const InfoBox = ({weatherinfo}) => {
      if (!weatherinfo) {
        return null; // or <p>Loading...</p>
    }
    let warmimage = "https://cdn-icons-png.flaticon.com/512/2592/2592103.png";
    let coldimage = "https://cdn-icons-png.flaticon.com/512/6711/6711044.png";
    let rainyimage = "https://img.freepik.com/premium-vector/weather-forecast-icon-sun-rain-clouds_739746-67.jpg?w=360";
    
  return (
    <div className="center">
         <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        
        image={weatherinfo.temperature > 30 ? warmimage : weatherinfo.temperature < 15 ? coldimage : rainyimage}
        title="weather"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {weatherinfo.city} <br />{weatherinfo.temperature > 30 ? <SunnyIcon/> : weatherinfo.temperature < 15 ? <AcUnitIcon/> : <ThunderstormIcon/>} <br /> Temp: {weatherinfo.temperature}°C
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          Overview: {weatherinfo.description}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Humidity: {weatherinfo.humidity}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Min Temp: {weatherinfo.tMin}°C
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Max temp: {weatherinfo.tMax}°C
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Feels Like: {weatherinfo.feels}°C
        </Typography>
      </CardContent>
      <CardActions>
       
      </CardActions>
    </Card>
      
    </div>
  )
}

export default InfoBox
