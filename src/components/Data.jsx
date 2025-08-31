import React, {useState} from 'react';
import Form from "./Form.jsx";
import Weather from "./Weather.jsx";

function Data() {
    const [weather, setWeather] = useState(null);
    return (
        <div>
            <Form setWeather={setWeather}/>
            <Weather weather={weather} />
        </div>
    );
}

export default Data;