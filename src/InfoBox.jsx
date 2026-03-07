import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './InfoBox.css'
import SevereColdIcon from '@mui/icons-material/SevereCold';
export default function InfoBox ({info}){
    const Init_Url= "https://images.unsplash.com/photo-1640888760062-731cf8fa1412?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y2xlYXIlMjBza3l8ZW58MHx8MHx8fDA%3D"
const Hot_Url="https://media.istockphoto.com/id/155350460/photo/the-desert-in-western-india.webp?a=1&b=1&s=612x612&w=0&k=20&c=KPQ7WReIqhJCOeYJo--JG8oWgdji-8_NgqdG7uLNQUs="
const Cold_Url="https://images.unsplash.com/photo-1641719061676-f7e9104b79d9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29sZCUyMHNlYXNvbnxlbnwwfHwwfHx8MA%3D%3D"
const Rainy_Url="https://images.unsplash.com/photo-1691265690307-47c9a0cffb0a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHJhaW55JTIwc2Vhc29ufGVufDB8fDB8fHww"
    return(
        <div className="InfoBox">
            <div className='cardContainer'>
            <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt="green iguana"
        height="140"
        image={info.humidity > 80 ? Rainy_Url : info.temp > 15 ? Hot_Url : Cold_Url}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
        {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} >
          <p> Temperature={info.temp} </p>  
          <p>Humidity={info.humidity}</p>
          <p>Min Temp={info.tempmin}&deg;C</p>
          <p>Max Temp={info.tempmax}&deg;C</p>
          <p>The weather can be described as {info.weather}and feelslike {info.feelslike}&deg;C </p>
        </Typography>
      </CardContent>
      <CardActions>
        
      </CardActions>
    </Card>
    </div>
        </div>
    )
}