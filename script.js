let api_key="ad9ef49fba8ad7c228c27909a12db07b"
let url = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
let weatherCondi=document.querySelector(".condition");
let btn=document.querySelector("button");
let search=document.querySelector(".searchBox");
async function checkWeather(city) {
    try{
    let result=await axios.get(url+city+`&appid=${api_key}`)
    
  
    
  console.log(result)
    document.querySelector(".city").innerHTML=result.data.name;
    document.querySelector(".temp").innerHTML=Math.round(result.data.main.temp)+"°C";
    document.querySelector(".humidity").innerHTML=result.data.main.humidity+"%";
    document.querySelector(".speed").innerHTML=result.data.wind.speed+"km/hr";
    let condition=result.data.weather[0].main;
    if(condition=="Clouds"){
       weatherCondi.src="clouds.png"
    }
    else if(condition=="Clear"){
        weatherCondi.src="clear.png"
    }
    else if(condition=="Drizzle"){
         weatherCondi.src="drizzle.png"
    }
    else if(condition=="Rain"){
         weatherCondi.src="rain.png"
    }
    else if(condition=="Snow"){
         weatherCondi.src="snow.png"
    }
    else if(condition=="Wind"){
         weatherCondi.src="wind.png"
    }
    else if(condition=="Humidity"){
         weatherCondi.src="humidity.png"
    }
    else{
        weatherCondi.src="mist.png"
    }
     document.querySelector(".error").style.display="none"
      document.querySelector(".weather").style.display="block";
    
}
catch(err){
    console.log(err)
     document.querySelector(".error").style.display="block"
        document.querySelector(".weather").style.display="none";

}
}

btn.addEventListener("click",async()=>{
    let city=search.value
    checkWeather(city);
})
