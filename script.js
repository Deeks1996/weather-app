const searchBtn = document.getElementById("searchBtn");
var cityInput = document.getElementById("city");
const weatherInfo = document.getElementById("weatherInfo");

// Fetch coordinates from city name
async function getCoordinates(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;

  const response = await fetch(url);
  if (!response.ok) throw new Error("City not found");

  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error("City not found");
  }

  const { latitude, longitude, name, country } = data.results[0];
  return { latitude, longitude, name, country };
}

// Fetch weather using coordinates
async function getWeather(city) {
  try {
    const { latitude, longitude, name, country } = await getCoordinates(city);

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

    const response = await fetch(url);
    if (!response.ok) throw new Error("Weather not available");

    const data = await response.json();

    const temp = data.current_weather.temperature;
    const wind = data.current_weather.windspeed;

    weatherInfo.innerHTML = `
      <h2>${name}, ${country}</h2>
      <p><strong>Temperature:</strong> ${temp}°C</p>
      <p><strong>Wind Speed:</strong> ${wind} km/h</p>
    `;
    
    cityInput.value = ""
  } catch (error) {
    weatherInfo.innerHTML = `<p>❌ ${error.message}</p>`;
  }
}

// Button click
searchBtn.addEventListener("click", () => {
  getWeather(cityInput.value.trim());
});

// Press Enter
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    getWeather(cityInput.value.trim());
  }
});
