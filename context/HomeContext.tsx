import React,{
createContext,
ReactNode,
useContext,
useEffect,
useState
}from"react";

import {AuthContext} from "@/context/AuthContext";
import {getHomeData} from "@/service/homeService";

import * as Location from "expo-location";
import axios from "axios";

interface Weather{
temperature:number|string;
condition:string;
city:string;
icon:string;
}

interface HomeContextType{
journals:any[];
totalEntries:number;
happyDays:number;
loading:boolean;
refresh:()=>Promise<void>;
weather:Weather|null;
}

export const HomeContext=createContext<HomeContextType>(
{} as HomeContextType
);

export const HomeProvider=({
children,
}:{
children:ReactNode;
})=>{

const{user,loading:authLoading}=useContext(AuthContext);

const[journals,setJournals]=useState<any[]>([]);
const[totalEntries,setTotalEntries]=useState(0);
const[happyDays,setHappyDays]=useState(0);
const[loading,setLoading]=useState(false);
const[weather,setWeather]=useState<Weather|null>(null);

const API_KEY="4352f9c0a08ca3a7aa3db0df9ba6ac0f";

const loadHome=async()=>{

try{

setLoading(true);

const data=await getHomeData();

setJournals(data.journals||[]);
setTotalEntries(data.totalEntries||0);
setHappyDays(data.happyDays||0);

}
catch(error){

console.log("LOAD HOME ERROR",error);

}
finally{

setLoading(false);

}

};

const loadWeather=async()=>{

try{

const permission=
await Location.requestForegroundPermissionsAsync();

if(permission.status!=="granted"){

console.log("Location Permission Denied");

return;

}

const location=
await Location.getCurrentPositionAsync({
accuracy:Location.Accuracy.Balanced
});

const{
latitude,
longitude,
}=location.coords;

console.log("LAT",latitude);
console.log("LON",longitude);

const response=
await axios.get(
`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
);

console.log("WEATHER RESPONSE",response.data);

setWeather({

temperature:Math.round(response.data.main.temp),

condition:response.data.weather[0].main,

city:response.data.name,

icon:response.data.weather[0].icon,

});

}
catch(error:any){

console.log("WEATHER ERROR");

console.log(error.response?.data);

console.log(error.message);

setWeather({

temperature:"--",

condition:"Unavailable",

city:"",

icon:"",

});

}

};

const refresh=async()=>{

await loadHome();

await loadWeather();

};

useEffect(()=>{

if(!authLoading&&user){

refresh();

}

},[user,authLoading]);

return(

<HomeContext.Provider
value={{

journals,

totalEntries,

happyDays,

loading,

refresh,

weather,

}}
>

{children}

</HomeContext.Provider>

);

};