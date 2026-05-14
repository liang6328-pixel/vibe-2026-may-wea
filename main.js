 
document.addEventListener('DOMContentLoaded', () => {
    const apiKey = 'bac941c9f76b6ec8e252218dcea0320f';
    const searchBtn = document.getElementById('search-btn');
    const cityInput = document.getElementById('city-input');
    const cityNameEl = document.getElementById('city-name');
    const weatherDescriptionEl = document.getElementById('weather-description');
    const temperatureEl = document.getElementById('temperature');
    const weatherIconEl = document.getElementById('weather-icon');
    const defaultCity = 'London';

    async function getWeather(city) {
        const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        try {
            const response = await fetch(apiUrl);
            if (!response.ok) {
                throw new Error('City not found');
            }
            const data = await response.json();
            updateUI(data);
        } catch (error) {
            alert(error.message);
        }
    }

    function updateUI(data) {
        cityNameEl.textContent = data.name;
        weatherDescriptionEl.textContent = data.weather[0].description;
        temperatureEl.textContent = `${Math.round(data.main.temp)}°C`;
        weatherIconEl.src = `http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    }

    searchBtn.addEventListener('click', () => {
        const city = cityInput.value.trim();
        if (city) {
            getWeather(city);
        }
    });

    cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const city = cityInput.value.trim();
            if (city) {
                getWeather(city);
            }
        }
    });

    getWeather(defaultCity);
});
