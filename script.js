async function getWeather() {

    const city = document.getElementById("city").value;

    const apiKey = "d1f026a06046511331fab5c5df4a2e51";

    const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);

    const data = await response.json();

    const icon = data.weather[0].icon;

    const iconUrl =
`https://openweathermap.org/img/wn/${icon}@2x.png`;

    document.getElementById("result").innerHTML = `
        <h2>${data.name}</h2>

        <img src="${iconUrl}">

        <p>🌡 Temperature: ${data.main.temp} °C</p>

        <p>☁ Weather: ${data.weather[0].description}</p>

        <p>💧 Humidity: ${data.main.humidity}%</p>
    `;
}