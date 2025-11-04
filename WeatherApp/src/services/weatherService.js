const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY; // Replace this with your key

export async function fetchWeatherByCity(city) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        const data = await response.json();

        if (data.cod !== 200) {
            throw new Error(data.message || 'City not found');
        }

        return parseWeatherData(data);
    } catch (error) {
        throw new Error('⚠️ Failed to fetch weather data. Please check your spelling or try again.');
    }
}

export async function fetchWeatherByCoordinates(lat, lon) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
        );
        const data = await response.json();

        if (data.cod !== 200) {
            throw new Error(data.message || 'Failed to fetch weather data');
        }

        return parseWeatherData(data);
    } catch (error) {
        throw new Error('⚠️ Failed to fetch weather data for your location.');
    }
}

function parseWeatherData(data) {
    const condition = data.weather[0].main.toLowerCase();
    const weatherType = getWeatherType(condition);

    return {
        city: data.name,
        country: data.sys.country,
        temperature: Math.round(data.main.temp),
        feelsLike: Math.round(data.main.feels_like),
        condition: data.weather[0].main,
        description: data.weather[0].description,
        humidity: data.main.humidity,
        windSpeed: Math.round(data.wind.speed),
        icon: data.weather[0].icon,
        weatherType,
        timezone: data.timezone,
        sunrise: data.sys.sunrise,
        sunset: data.sys.sunset,
    };
}

function getWeatherType(condition) {
    if (condition.includes('clear')) return 'clear';
    if (condition.includes('cloud')) return 'clouds';
    if (condition.includes('rain') || condition.includes('drizzle')) return 'rain';
    if (condition.includes('snow')) return 'snow';
    if (condition.includes('thunderstorm')) return 'thunderstorm';
    if (condition.includes('mist') || condition.includes('fog') || condition.includes('haze')) return 'mist';
    return 'clouds';
}

export function getSeason() {
    const month = new Date().getMonth() + 1;
    if (month >= 3 && month <= 5) return 'spring';
    if (month >= 6 && month <= 8) return 'summer';
    if (month >= 9 && month <= 11) return 'autumn';
    return 'winter';
}
