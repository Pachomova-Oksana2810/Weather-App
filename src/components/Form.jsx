import React, {useState} from 'react';
import {ApiKey} from '../utils/Const.jsx';

function Form({setWeatherData}) {
    const [city, setCity] = useState('');
    const [date, setDate] = useState("");

    const getWeather = async (e) =>{
        e.preventDefault();
        if (!city || !date) return;

        try {
            const response  = await fetch(
                    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${ApiKey}&units=metric`);
            const data = await response.json();
            if(data.cod !== "200") throw new Error(data.message);
            const targetDate = new Date(date);

            const forecast = data.list.reduce((prev, curr) => {
                const prevDiff = Math.abs(new Date(prev.dt_txt) - targetDate);
                const currDiff = Math.abs(new Date(curr.dt_txt) - targetDate);
                return currDiff < prevDiff ? curr : prev;
            });

            forecast.city = data.city;
            setWeatherData(forecast);
        }catch (err){
            console.error("Error fetching forecast:",err);
            setWeatherData(null);
        }
    };
    return (
        <div className="column form">
            <form onSubmit={getWeather}>
                <input
                type= 'text'
                placeholder= "Enter city..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
                />
                <br/>
                <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}/>
                <br/>
                <button type= "submit"> 🌤 Get weather</button>
            </form>
        </div>
    );
}

export default Form;