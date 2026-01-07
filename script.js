async function getWeather() {
    const city = document.getElementById('city').value.trim();
    if (!city) {
        displayError('Please enter a city name.');
        return;
    }
    const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('City not found or API error.');
        }
        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        displayError(error.message);
    }
}

function displayWeather(data) {
    const weatherDiv = document.getElementById('weather');
    const current = data.current_condition[0];
    const temp = current.temp_C;
    const condition = current.weatherDesc[0].value;
    const humidity = current.humidity;
    const wind = current.windspeedKmph;

    weatherDiv.innerHTML = `
        <h2>Weather in ${data.nearest_area[0].areaName[0].value}</h2>
        <p><strong>Temperature:</strong> ${temp}°C</p>
        <p><strong>Condition:</strong> ${condition}</p>
        <p><strong>Humidity:</strong> ${humidity}%</p>
        <p><strong>Wind Speed:</strong> ${wind} km/h</p>
    `;
    weatherDiv.classList.remove('error');
}

function displayError(message) {
    const weatherDiv = document.getElementById('weather');
    weatherDiv.innerHTML = `<p class="error">${message}</p>`;
    weatherDiv.classList.add('error');
}

// Load default weather on page load
window.onload = () => getWeather();