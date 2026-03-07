import SearchBox from "./searchbox"
import InfoBox from "./infoBox"
import { useState } from "react"

export default function WeatherApp(){
    const [weatherInfo,setweatherInfo]=useState({
    
        city:"Delhi",
feelslike:32.23,
humidity:10,
temp:34.77,
tempmin:34.77,
tempmax:34.77,
weather:"clearsky"
    
 } )
 let updateInfo=(newInfo)=>{
setweatherInfo(newInfo)
 }
    return(
<div style={{textAlign:"center"}}>
    <h2>Weather App</h2>
    <SearchBox updateInfo={updateInfo}/>
    <InfoBox info={weatherInfo}/>
</div>
    )
}