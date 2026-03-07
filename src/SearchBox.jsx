import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBos.css"
import { useState } from 'react';
export default function SearchBox ({updateInfo}){
    let [city,setCity] = useState ("")
    let [error,setError]=useState("")
    const API_url= "https://api.openweathermap.org/data/2.5/weather";
    const API_key="7ab837344812228888cde1a103f4003c"

    let getWeatherInfo=async()=>{
        try{
  let response = await fetch(`${API_url}?q=${city}&appid=${API_key}&units=metric`)
  let jsonResponse= await response.json()
  console.log(jsonResponse)
  let result={
    city:city,
    temp:jsonResponse.main.temp,
    tempmin: jsonResponse.main.temp_min,
    tempmax:jsonResponse.main.temp_max,
    humidity:jsonResponse.main.humidity,
    feelsLike:jsonResponse.main.feels_like,
    weather:jsonResponse.weather[0].description

  }
  console.log(result)
  return result
    }
    catch(err){
        throw err
    }}

    let handleChange= (evt)=>{
        setCity(evt.target.value)
    }
    let handleSubmit =async(evt)=>{
        try{
        evt.preventDefault();
        console.log(city)
        setCity ("")
       let newInfo=await getWeatherInfo()
       updateInfo(newInfo )
    } catch(err){
        setError("no such place in our API")
    }
}
    return (
        <div className='SearchBox'>
            <h3>Search for the weather</h3>
            <form onSubmit={handleSubmit}>
                 <TextField id="City"
                  label="City Name"
                   variant="outlined"
                   required 
                   onChange={handleChange} />
                 <br></br>
                 <br></br>
                 <Button variant="contained" type='submit' >
        SEARCH
      </Button>
      {error && <p>no such place exist!</p>}
            </form>
        </div>
    )
    }