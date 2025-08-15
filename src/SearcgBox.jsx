import React from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';
import './SeacgBox.css';

const SearchBox = ({ updateinfo }) => {
    let API_URL = "https://api.openweathermap.org/data/2.5/weather";
    let API_KEY = "9a1802366120f59d937e2454ee3a1910";
    const [city, setCity] = React.useState('');
    let [error, setError] = React.useState(false);

    let getWeather = async (cityName) => {
        try {
            let res = await fetch(`${API_URL}?q=${cityName}&appid=${API_KEY}&units=metric`);
            
            if (!res.ok) {
                throw new Error("City not found");
            }
            
            let jsonres = await res.json();
            
            let result = {
                city: cityName,
                temperature: jsonres.main.temp,
                description: jsonres.weather[0].description,
                tMin: jsonres.main.temp_min,
                tMax: jsonres.main.temp_max,
                feels: jsonres.main.feels_like,
                humidity: jsonres.main.humidity,
                pressure: jsonres.main.pressure,
            }
            
            console.log(result);
            return result;
        } catch (error) {
            throw error;
        }
    }

    let handleevent = (e) => {
        setCity(e.target.value);
    }

    let handleSubmit = async (e) => {
        e.preventDefault();
        setError(false);  // Reset error state
        console.log(city);
        
        try {
            let newinfo = await getWeather(city);  // Pass city before clearing
            updateinfo(newinfo);
            setCity("");  // Clear after success
        } catch (error) {
            setError(true);
        }
    }

    return (
        <form className='hellocen' onSubmit={handleSubmit}>
            <h1>Looking for weather? Enter your city name!</h1>
            <TextField onChange={handleevent} required id="outlined-basic" value={city} label="Search City" variant="outlined" />
            <br />
            <br />
            <Button endIcon={<SearchIcon />} variant="contained" type='submit'>Search</Button>
            {error && <p>Please enter a valid city name!</p>}
        </form>
    )
}


export default SearchBox;
