const apiKey = "56b555a6d5d606dd10b5a54480029caa"; // Get a free API key from https://openweathermap.org/api

let weatherData = []; // Array to store weather data

async function getWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();

        // Check if the API returned an error
        if (data.cod && data.cod !== 200) {
            console.error("API Error:", data.message);
            return null;
        }

        // Return the data
        return {
            name: data.name,
            temp: data.main.temp,
            condition: data.weather[0].description,
            humidity: data.main.humidity,
            icon: data.weather[0].icon,
            country: data.sys.country
        };

    } catch (error) {
        console.error("Error fetching data:", error);
        return null;
    }
}

async function loadWeatherData() {
    const cities = ['London', 'New York', 'Tokyo', 'Paris', 'Sydney', 'Moscow', 'Cairo', 'Rio de Janeiro'];
    weatherData = [];

    for (const city of cities) {
        const data = await getWeather(city);
        if (data) {
            weatherData.push(data);
        }
    }

    displayWeather();
}

function displayWeather() {
    const tempCards = document.querySelector('.temp-cards');
    tempCards.innerHTML = ''; // Clear existing content

    weatherData.forEach(city => {
        const card = document.createElement('div');
        card.className = 'weather-card';
        // Set background image based on condition
        const bgImage = getBackgroundImage(city.condition, city.temp);
        card.style.backgroundImage = `url('${bgImage}')`;
        card.innerHTML = `
            <h3>${city.name}</h3>
            <img src="https://openweathermap.org/img/wn/${city.icon}@2x.png" alt="${city.condition}">
            <p>Temperature: ${city.temp}°C</p>
            <p>Condition: ${city.condition}</p>
            <p>Humidity: ${city.humidity}%</p>
        `;
        tempCards.appendChild(card);
    });
}

function getBackgroundImage(condition, temp) {
    const lowerCondition = condition.toLowerCase();
    if (lowerCondition.includes('rain') || lowerCondition.includes('drizzle')) {
        return 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80';
    } else if (lowerCondition.includes('snow')) {
        return 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80';
    } else if (lowerCondition.includes('clear') || lowerCondition.includes('sunny')) {
        return 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80';
    } else if (lowerCondition.includes('cloud')) {
        return 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80';
    } else if (temp > 30) {
        return 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80';
    } else if (temp > 20) {
        return 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80';
    } else if (temp > 10) {
        return 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80';
    } else if (temp > 0) {
        return 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80';
    } else {
        return 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80';
    }
}

// Auto-run on page load
window.addEventListener('load', loadWeatherData);

// Country to city mapping
const countryToCity = {
    'india': 'Delhi',
    'united states': 'New York',
    'usa': 'New York',
    'us': 'New York',
    'united kingdom': 'London',
    'uk': 'London',
    'gb': 'London',
    'japan': 'Tokyo',
    'france': 'Paris',
    'australia': 'Sydney',
    'canada': 'Toronto',
    'germany': 'Berlin',
    'china': 'Beijing',
    'brazil': 'São Paulo',
    'russia': 'Moscow',
    'italy': 'Rome',
    'spain': 'Madrid',
    'mexico': 'Mexico City',
    'south korea': 'Seoul',
    'netherlands': 'Amsterdam'
};

// Search functionality
document.getElementById('search-btn').addEventListener('click', async () => {
    const input = document.getElementById('search').value.trim().toLowerCase();
    if (!input) return;

    let city = input;
    // Check if input is a country, map to a city
    if (countryToCity[input]) {
        city = countryToCity[input];
    }

    const data = await getWeather(city);
    if (data) {
        // Display searched city prominently
        displaySearchedCity(data);
        // Change background based on climate and temperature
        setBackground(data);
    } else {
        // Display error message
        displayError(`No weather data found for "${input}". Please try a valid city or country name.`);
    }
});

function displaySearchedCity(data) {
    const tempCards = document.querySelector('.temp-cards');
    // Remove existing searched city card if any
    const existingSearched = document.querySelector('.searched-city');
    if (existingSearched) existingSearched.remove();

    const card = document.createElement('div');
    card.className = 'weather-card searched-city';
    card.innerHTML = `
        <h3>${data.name}, ${data.country} (Searched)</h3>
        <img src="https://openweathermap.org/img/wn/${data.icon}@2x.png" alt="${data.condition}">
        <p><strong>Temperature:</strong> ${data.temp}°C</p>
        <p><strong>Climate:</strong> ${data.condition}</p>
        <p>Humidity: ${data.humidity}%</p>
    `;
    // Insert at the beginning
    tempCards.insertBefore(card, tempCards.firstChild);
}

function setBackground(data) {
    const body = document.body;
    // Remove previous background classes
    body.className = body.className.replace(/\bweather-bg-\w+/g, '').trim();

    let bgClass = 'weather-bg-default';

    // Set background based on climate (condition and temp)
    const temp = data.temp;
    const condition = data.condition.toLowerCase();

    if (condition.includes('rain') || condition.includes('drizzle')) {
        bgClass = 'weather-bg-rainy';
    } else if (condition.includes('snow')) {
        bgClass = 'weather-bg-snowy';
    } else if (condition.includes('clear') || condition.includes('sunny')) {
        bgClass = 'weather-bg-sunny';
    } else if (condition.includes('cloud')) {
        bgClass = 'weather-bg-cloudy';
    } else if (temp > 30) {
        bgClass = 'weather-bg-hot';
    } else if (temp > 20) {
        bgClass = 'weather-bg-warm';
    } else if (temp > 10) {
        bgClass = 'weather-bg-mild';
    } else if (temp > 0) {
        bgClass = 'weather-bg-cool';
    } else {
        bgClass = 'weather-bg-cold';
    }

    body.classList.add(bgClass);
}
