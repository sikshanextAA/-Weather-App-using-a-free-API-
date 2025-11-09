// --- DOM Elements ---
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const initialStateDiv = document.getElementById('initial-state');
const loadingDiv = document.getElementById('loading-state');
const weatherDisplayDiv = document.getElementById('weather-display');
const errorDiv = document.getElementById('error-message');
const cityNameEl = document.getElementById('city-name');
const weatherIconEl = document.getElementById('weather-icon');
const temperatureEl = document.getElementById('temperature');
const descriptionEl = document.getElementById('description');
const humidityEl = document.getElementById('humidity');
const windSpeedEl = document.getElementById('wind-speed');

// --- MOCK DATABASE (No API needed!) ---
// We store weather data for a few cities here.
// The structure mimics a real API response.
const mockWeatherData = {
    "london": {
        name: "London", sys: { country: "GB" },
        main: { temp: 15, humidity: 72 },
        wind: { speed: 4.6 },
        weather: [{ description: "overcast clouds", icon: "04d" }]
    },
    "tokyo": {
        name: "Tokyo", sys: { country: "JP" },
        main: { temp: 28, humidity: 80 },
        wind: { speed: 5.1 },
        weather: [{ description: "scattered clouds", icon: "03n" }]
    },
    "sydney": {
        name: "Sydney", sys: { country: "AU" },
        main: { temp: 22, humidity: 60 },
        wind: { speed: 8.2 },
        weather: [{ description: "clear sky", icon: "01d" }]
    },
    "dehradun": {
        name: "Dehradun", sys: { country: "IN" },
        main: { temp: 30, humidity: 75 },
        wind: { speed: 3.1 },
        weather: [{ description: "haze", icon: "50d" }]
    }
};

// --- Functions ---
function setUIState(state) {
    initialStateDiv.classList.add('hidden');
    loadingDiv.classList.add('hidden');
    weatherDisplayDiv.classList.add('hidden');
    errorDiv.classList.add('hidden');

    if (state === 'initial') initialStateDiv.classList.remove('hidden');
    if (state === 'loading') loadingDiv.classList.remove('hidden');
    if (state === 'weather') weatherDisplayDiv.classList.remove('hidden');
    if (state === 'error') errorDiv.classList.remove('hidden');
}

function getWeather(city) {
    setUIState('loading');

    // Simulate a network delay (like a real API call)
    setTimeout(() => {
        const searchKey = city.toLowerCase();
        const data = mockWeatherData[searchKey];

        if (data) {
            updateWeatherUI(data);
        } else {
            showError(`'${city}' was not found in our mock database.`);
        }
    }, 500); // 500 milliseconds = 0.5 second delay
}

function updateWeatherUI(data) {
    setUIState('weather');
    cityNameEl.textContent = `${data.name}, ${data.sys.country}`;
    temperatureEl.textContent = `${Math.round(data.main.temp)}°C`;
    descriptionEl.textContent = data.weather[0].description;
    humidityEl.textContent = `${data.main.humidity}%`;
    windSpeedEl.textContent = `${data.wind.speed.toFixed(1)} km/h`;
    // We use the same OpenWeatherMap icon URLs for realism
    weatherIconEl.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    weatherIconEl.alt = data.weather[0].description;
}

function showError(message) {
    setUIState('error');
    errorDiv.querySelector('p').textContent = message;
}

function handleSearch() {
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
    }
}

// --- Event Listeners ---
searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        handleSearch();
    }
});