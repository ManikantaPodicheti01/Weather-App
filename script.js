const apiKey = "b6ffc577be98e938119b5d978d6320fd"; 

async function getWeather() {
  const city = document.getElementById("cityInput").value || "Hyderabad";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === 200) {
      document.getElementById("weather").innerHTML = `
        <h3>${data.name}, ${data.sys.country}</h3>
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="weather icon" />
        <p>🌡 Temp: ${data.main.temp}°C</p>
        <p>☁️ Weather: ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬 Wind: ${data.wind.speed} m/s</p>
      `;

      getForecast(city);
    } else {
      document.getElementById("weather").innerHTML = `<p>❌ ${data.message}</p>`;
      document.getElementById("forecast").innerHTML = "";
    }
  } catch (error) {
    document.getElementById("weather").innerHTML = `<p>⚠️ Error fetching data</p>`;
    console.error("Error:", error);
  }
}

async function getForecast(city) {
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === "200") {
      let forecastHTML = "";
      for (let i = 0; i < data.list.length; i += 8) { 
        const day = data.list[i];
        forecastHTML += `
          <div class="forecast-day">
            <h4>${new Date(day.dt_txt).toLocaleDateString("en-US", { weekday: "short" })}</h4>
            <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png" alt="forecast icon" />
            <p>${day.main.temp}°C</p>
          </div>
        `;
      }
      document.getElementById("forecast").innerHTML = forecastHTML;
    } else {
      document.getElementById("forecast").innerHTML = `<p>⚠️ Forecast not available</p>`;
    }
  } catch (error) {
    document.getElementById("forecast").innerHTML = `<p>⚠️ Error loading forecast</p>`;
    console.error("Error:", error);
  }
}
