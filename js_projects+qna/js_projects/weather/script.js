const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (!city) {
        alert("Please enter a city name!");
        return;
    }
    getWeather(city);
});

async function getWeather(city) {

const url = `https://cors-anywhere.herokuapp.com/https://wttr.in/${encodeURIComponent(city)}?format=j1`;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("City not found");

        const data = await response.json();
        const current = data.current_condition[0];
        const weatherDesc = current.weatherDesc[0].value;

        // Simple icon selection based on weather description
        let icon = "";
        if (weatherDesc.toLowerCase().includes("sun")) icon = "☀️";
        else if (weatherDesc.toLowerCase().includes("rain")) icon = "🌧️";
        else if (weatherDesc.toLowerCase().includes("cloud")) icon = "☁️";
        else if (weatherDesc.toLowerCase().includes("snow")) icon = "❄️";
        else icon = "🌡️";

        weatherResult.innerHTML = `
            <h2>${city}</h2>
            <p style="font-size:50px">${icon}</p>
            <p><strong>${current.temp_C}°C</strong> - ${weatherDesc}</p>
            <p>Humidity: ${current.humidity}%</p>
            <p>Wind: ${current.windspeedKmph} km/h</p>
        `;
    } catch (error) {
        weatherResult.innerHTML = `<p style="color:red">${error.message}</p>`;
    }
}
