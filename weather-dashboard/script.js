
const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const statusText = document.getElementById("status");
const weatherContent = document.getElementById("weather-content");

const weatherTypes = {
    0: ["Clear Sky", "☀️"],
    1: ["Mainly Clear", "🌤️"],
    2: ["Partly Cloudy", "⛅"],
    3: ["Overcast", "☁️"],
    45: ["Foggy", "🌫️"],
    48: ["Rime Fog", "🌫️"],
    51: ["Light Drizzle", "🌦️"],
    53: ["Drizzle", "🌦️"],
    55: ["Heavy Drizzle", "🌧️"],
    61: ["Light Rain", "🌧️"],
    63: ["Moderate Rain", "🌧️"],
    65: ["Heavy Rain", "🌧️"],
    71: ["Light Snow", "🌨️"],
    73: ["Snow", "❄️"],
    75: ["Heavy Snow", "❄️"],
    80: ["Rain Showers", "🌦️"],
    81: ["Heavy Showers", "🌧️"],
    82: ["Violent Showers", "⛈️"],
    95: ["Thunderstorm", "⛈️"],
    96: ["Thunderstorm with Hail", "⛈️"],
    99: ["Heavy Thunderstorm", "⛈️"]
};

function getWeather(code) {
    return weatherTypes[code] || ["Unknown", "🌡️"];
}

function formatDay(dateString) {
    return new Date(dateString + "T12:00:00")
        .toLocaleDateString("en-US", { weekday: "short" });
}

async function getWeatherData(city) {
    try {
        searchBtn.disabled = true;
        searchBtn.textContent = "Searching...";
        statusText.textContent = "Fetching weather information...";
        weatherContent.classList.add("hidden");

        // Step 1: Find city coordinates
        const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to search for this city.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Please enter a valid city name.");
        }

        const place = geoData.results[0];

        // Step 2: Get weather using coordinates
        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Unable to fetch weather information.");
        }

        const data = await weatherResponse.json();

        displayWeather(place, data);

        statusText.textContent =
            `Weather successfully loaded for ${place.name}.`;

        weatherContent.classList.remove("hidden");

    } catch (error) {
        statusText.textContent = error.message;
    } finally {
        searchBtn.disabled = false;
        searchBtn.textContent = "Search";
    }
}

function displayWeather(place, data) {
    const current = data.current;
    const daily = data.daily;

    const [description, icon] = getWeather(current.weather_code);

    document.getElementById("city-name").textContent =
        `${place.name}, ${place.country}`;

    document.getElementById("current-date").textContent =
        new Date(current.time).toLocaleString("en-US", {
            dateStyle: "full",
            timeStyle: "short"
        });

    document.getElementById("weather-icon").textContent = icon;
    document.getElementById("temperature").textContent =
        Math.round(current.temperature_2m);

    document.getElementById("weather-description").textContent =
        description;

    document.getElementById("feels-like").textContent =
        Math.round(current.apparent_temperature);

    document.getElementById("humidity").textContent =
        `${current.relative_humidity_2m}%`;

    document.getElementById("wind").textContent =
        `${current.wind_speed_10m} km/h`;

    document.getElementById("rain").textContent =
        `${current.precipitation} mm`;

    // Display five-day forecast
    const forecastContainer = document.getElementById("forecast");

    forecastContainer.innerHTML = "";

    daily.time.forEach((date, index) => {
        const [forecastDescription, forecastIcon] =
            getWeather(daily.weather_code[index]);

        const card = document.createElement("div");
        card.className = "forecast-card";

        const day = document.createElement("p");
        day.textContent = formatDay(date);

        const iconElement = document.createElement("div");
        iconElement.className = "forecast-icon";
        iconElement.textContent = forecastIcon;

        const condition = document.createElement("p");
        condition.textContent = forecastDescription;

        const high = document.createElement("h3");
        high.textContent =
            `${Math.round(daily.temperature_2m_max[index])}°C`;

        const low = document.createElement("p");
        low.className = "low";
        low.textContent =
            `${Math.round(daily.temperature_2m_min[index])}°C`;

        card.append(day, iconElement, condition, high, low);
        forecastContainer.appendChild(card);
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (city) {
        getWeatherData(city);
    }
});
