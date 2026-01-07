# Weather API Display

## Description
The Weather API Display is a simple client-side web application that fetches and displays current weather information for a user-specified city. It provides real-time weather data including temperature, weather conditions, humidity, and wind speed, with a clean, user-friendly interface.

## Features
- City input field pre-filled with "London"
- "Get Weather" button to fetch weather data
- Display of city name, temperature (Celsius), weather condition, humidity, wind speed
- Error handling for invalid cities or network issues
- Auto-load weather for London on page load

## How to Use
1. Open the web page in a browser.
2. Enter a city name in the input field (or leave as default "London").
3. Click "Get Weather" to fetch and display the weather.
4. View the weather details in the display area.
5. If there's an error, an error message will appear.

## How to Run
Since this is a static client-side application, simply open `index.html` in any modern web browser. No server setup is required. If you prefer, you can serve it via a simple HTTP server for local testing.

## Technologies Used
- HTML for structure
- CSS for styling (inline styles)
- JavaScript for functionality (async/await, fetch API)

## Prerequisites
- A modern web browser with JavaScript enabled
- Internet connection for API requests (uses wttr.in, no API key needed)

## API Details
Uses the wttr.in weather API (https://wttr.in/) for free weather data.