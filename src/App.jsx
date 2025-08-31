import  './App.css'
import Info from "./components/Info.jsx";
import {useState} from "react";
import Form from "./components/Form.jsx";
import Weather from "./components/Weather.jsx";

function App() {
    const [weatherData, setWeatherDate] = useState(null);
    return (
        <div className="wrapper">
            <div className="main">
                <div className="column info">
                    <Info />
                </div>
                <div className="column form">
                    <Form setWeatherData={setWeatherDate} />
                </div>
                <div className="column weather">
                    <Weather data={weatherData} />
                </div>
            </div>
        </div>
    );
}


export default App