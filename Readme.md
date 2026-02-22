-- Weather Application-------

--- features: --
-- --chnage the background accourding to the climate--
-- -- tempoarature : --
-- api:async function getWeather(city) {
    const apiKey = "YOUR_API_KEY_HERE";
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
    const data = await response.json();
    
    // This is where you update your HTML with 'data'
    console.log(data);
}--
