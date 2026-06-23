const apiKey = "87519aaa482c024d05b3d3ebc56ad0b1";

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");

const provinces = [
"Kabul",
"Jalalabad",
"Kandahar",
"Herat",
"Khost",
"Ghazni",
"Kunduz",
"Bamyan",
"Lashkar Gah",
"Farah",
"Taloqan",
"Laghman"
];

async function getWeather(city){

const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

const response=await fetch(url);
const data=await response.json();

if(data.cod!=200)return;

cityName.innerHTML=data.name;
temperature.innerHTML=Math.round(data.main.temp);
description.innerHTML=data.weather[0].description;
humidity.innerHTML=data.main.humidity+"%";
wind.innerHTML=data.wind.speed+" km/h";
weatherIcon.src=`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
}

searchBtn.onclick=()=>{
getWeather(cityInput.value);
};

async function loadCards(){

const left=document.getElementById("leftCards");
const right=document.getElementById("rightCards");

for(let i=0;i<provinces.length;i++){

const city=provinces[i];

const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

const response=await fetch(url);
const data=await response.json();

if(data.cod!=200) continue;

const card=document.createElement("div");
card.className="city-card";

card.innerHTML=`
<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
<h3>${data.name}</h3>
<p>${Math.round(data.main.temp)}°C</p>
<p>${data.weather[0].description}</p>
`;

card.onclick=()=>getWeather(city);

if(i<6){
left.appendChild(card);
}else{
right.appendChild(card);
}

}
}

loadCards();
getWeather("Jalalabad");
