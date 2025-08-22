import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
  let [weatherData,setWeatherData]=useState('')
  let getData=async(event)=>{
      event.preventDefault()
      let cityName=event.target.city.value
      // console.log(cityName)
      let url=`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=9e4524de6a84e5ebf07e12d7f2a6b9ad`
      let data=await fetch(url)
      let weatherReport=await data.json()
      console.log(weatherReport)
      if(weatherReport.cod==200){
        setWeatherData(weatherReport)
      }
      else{
        setWeatherData('')
      }
  }
  let getDescription=()=>{
    let description=weatherData.weather[0].description
    console.log(description)
    if (description.includes("clear")) return "☀️";
    if (description.includes("cloud")) return "☁️";
    if (description.includes("rain")) return "🌧️";
    if (description.includes("drizzle")) return "🌦️";
    if (description.includes("thunderstorm")) return "⛈️";
    if (description.includes("snow")) return "❄️";
    if (description.includes("mist") || description.includes("fog") || description.includes("haze")) return "🌫️";
    if (description.includes("tornado")) return "🌪️";
    if (description.includes("dust") || description.includes("sand")) return "🌬️";
  }
  return (
    <div className="App">
      <div className='weatherOuter'>
        <h1>Weather Report</h1>
        <form onSubmit={getData}>
          <input type='text' placeholder='city name...' name='city'></input>
          <button type='submit'>Check</button>
        </form>
      </div>
     <div className='weatherReport'>
          {
          weatherData!==''
          ?
          <>
          <h3>{weatherData.name}&nbsp;&nbsp;&nbsp;<span style={{background:'yellow'}}>{weatherData.sys.country}</span></h3>
          <p className='temp'><b>{weatherData.main.temp}&deg;c</b><span>{getDescription()}</span></p>
          <p className='description'>{weatherData.weather[0].description}</p> 
          </>
          :
          "No Data Found"  
          }
     </div>
    </div>
  );
}

export default App;
