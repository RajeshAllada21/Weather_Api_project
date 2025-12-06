import React,{useRef,useState} from 'react';
import axios from 'axios';
import "./App.css";
function Weather(){
    const city=useRef();
    const[weather,setweather]=useState(null);

    const handlesubmit= async ()=>{
        const cityname=city.current.value;
        const apikey='5c3fb5cf78ba33163f8d780b7c982cfc';
        console.log(cityname);
        if (cityname===''){
            window.alert("enter a cityname");
            return;
        }
        const response=await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${apikey}`);
        setweather({data:response.data});
    }
    return(
        <>
            <div className="weather-container">
                <h1>Weather Application</h1>
                <input type="search" ref={city} placeholder="Enter city name..." />
                <button type="button" onClick={handlesubmit}>Submit</button>

                {weather && (
                    <div className="weather-result">
                        <h2>City: {weather.data.name}</h2>
                        <h2>Temp: {(weather.data.main.temp - 273.15).toFixed(2)}°C</h2>
                        <h2>Weather: {weather.data.weather[0].description}</h2>
                    </div>
                )}
            </div>
        
        </>
    )
}
export default Weather;