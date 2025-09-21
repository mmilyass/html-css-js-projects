let data;
let today;
let index = 0;
const apikey = "aec57b3783589990abee79b2c67e766b"
const cityname = document.querySelector(".cityname");
const temp = document.querySelector(".temp");
const humidity = document.querySelectorAll(".text")[0];
const sea_level = document.querySelectorAll(".text")[1];
const humi_value = document.querySelectorAll(".value")[0];
const seal_value = document.querySelectorAll(".value")[1];
const days = document.querySelectorAll(".key");
const tempers = document.querySelectorAll(".temper");
const cloud = document.querySelector(".img");
const imgs2 = document.querySelectorAll(".img2");
const day = new Date();
console.log(today);

const week = ["Sun", "Mon", "Tue", "Wedn", "Tuer", "Frid", "Satur"];

async function fetchwether(ct) {
    try {
        let apiurl = `https://api.openweathermap.org/data/2.5/forecast?q=${ct}&appid=${apikey}&units=metric`;
        data = await fetch(apiurl);
        data = await data.json();
        return data;
    }
    catch (error) {
        window.alert("City wasn't found!");
        return;
    }
}

function give_img_source(string) {
    if (string === "Clear")
        return "imgs/sunsun.png";
    if (string === "Clouds")
        return "imgs/cloude_sunny.png"
    if (string === "Rain")
        return "imgs/rainy.png"
    if (string === "Snow")
        return "imgs/snowy.png"
    if (string === "Thunderstorm")
        return "imgs/thundered.png"
}

function asign_day(each) {
    if (today === 7)
        today = 0;
    each.textContent = week[today];
    today++;
}

async function asign_day_cloud(each) {
    if (index === 4)
        index = 0;
    each.src = give_img_source(data.list[index].weather[0].main)
    index++
}

async function asign_temp(each) {
    if (index === 4)
        index = 0;
    each.textContent = Math.floor(data.list[index].main.temp, 1) + "°"
    index++
}

document.getElementById("mysubmit").onclick = async () => {
    today = day.getDay();
    let city = document.getElementById("city").value;
    if (city === "") {
        window.alert("enter a city please");
        return;
    }
    await fetchwether(city);
    if (data.cod !== "200")
        return;
    cityname.textContent = data.city.name;
    temp.textContent = Math.floor(data.list[0].main.temp, 1) + "°";
    cloud.src = give_img_source(data.list[0].weather[0].main);
    humi_value.textContent = data.list[0].main.humidity + "%";
    seal_value.textContent = `- - - - ${data.list[0].weather[0].main}`;
    days.forEach(day => { asign_day(day) })
    imgs2.forEach(img => { asign_day_cloud(img) })
    tempers.forEach(tmp => { asign_temp(tmp) })
    document.querySelector(".ccontainer").style.display = "flex";
}