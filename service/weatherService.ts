import axios from "axios";


const API_KEY = process.env.EXPO_PUBLIC_WEATHER_API_KEY;


export const getWeather = async()=>{

try{


const response = await axios.get(

`https://api.openweathermap.org/data/2.5/weather?q=Colombo&appid=${API_KEY}&units=metric`

);



return{

temperature:
Math.round(
response.data.main.temp
),


condition:
response.data.weather[0].main,


city:
response.data.name

};


}
catch(error){


console.log(
"WEATHER ERROR",
error
);


return{

temperature:"--",

condition:"Unavailable",

city:""


};


}

};