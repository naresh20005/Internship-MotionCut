import { useState, useEffect, useCallback } from 'react';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { ErrorAlert } from './components/ErrorAlert';
import { fetchWeatherByCity, fetchWeatherByCoordinates, getSeason } from './services/weatherService';

function App() {
  const [weather, setWeather] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastCity, setLastCity] = useState('');
  const [autoLocationAttempted, setAutoLocationAttempted] = useState(false);

  const getBackgroundImage = (weatherType) => {
    const season = getSeason();

    if (!weatherType) {
      return 'https://images.pexels.com/photos/531756/pexels-photo-531756.jpeg?auto=compress&cs=tinysrgb&w=1920';
    }

    switch (weatherType) {
      case 'clear':
        if (season === 'summer') {
          return 'https://images.pexels.com/photos/281260/pexels-photo-281260.jpeg?auto=compress&cs=tinysrgb&w=1920';
        }
        return 'https://images.pexels.com/photos/96622/pexels-photo-96622.jpeg?auto=compress&cs=tinysrgb&w=1920';
      case 'rain':
        return 'https://images.pexels.com/photos/1529360/pexels-photo-1529360.jpeg?auto=compress&cs=tinysrgb&w=1920';
      case 'snow':
        return 'https://images.pexels.com/photos/235621/pexels-photo-235621.jpeg?auto=compress&cs=tinysrgb&w=1920';
      case 'clouds':
        return 'https://images.pexels.com/photos/158163/clouds-cloudporn-weather-lookup-158163.jpeg?auto=compress&cs=tinysrgb&w=1920';
      case 'thunderstorm':
        return 'https://images.pexels.com/photos/1162251/pexels-photo-1162251.jpeg?auto=compress&cs=tinysrgb&w=1920';
      case 'mist':
        return 'https://images.pexels.com/photos/1367192/pexels-photo-1367192.jpeg?auto=compress&cs=tinysrgb&w=1920';
      default:
        return 'https://images.pexels.com/photos/531756/pexels-photo-531756.jpeg?auto=compress&cs=tinysrgb&w=1920';
    }
  };

  const handleSearch = async (city) => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchWeatherByCity(city);
      setWeather(data);
      setLastCity(city);
    } catch (err) {
      setError(err.message || 'An error occurred');
      setWeather(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    setIsLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const data = await fetchWeatherByCoordinates(
            position.coords.latitude,
            position.coords.longitude
          );
          setWeather(data);
          setLastCity(data.city);
        } catch (err) {
          setError(err.message || 'An error occurred');
        } finally {
          setIsLoading(false);
        }
      },
      () => {
        setError('Unable to retrieve your location. Please search for a city manually.');
        setIsLoading(false);
      }
    );
  };

  const refreshWeather = useCallback(async () => {
    if (lastCity && !isLoading) {
      try {
        const data = await fetchWeatherByCity(lastCity);
        setWeather(data);
      } catch (err) {
        console.error('Failed to refresh weather:', err);
      }
    }
  }, [lastCity, isLoading]);

  useEffect(() => {
    if (lastCity) {
      const interval = setInterval(refreshWeather, 60000);
      return () => clearInterval(interval);
    }
  }, [lastCity, refreshWeather]);

  useEffect(() => {
    if (!autoLocationAttempted) {
      setAutoLocationAttempted(true);
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            try {
              setIsLoading(true);
              const data = await fetchWeatherByCoordinates(
                position.coords.latitude,
                position.coords.longitude
              );
              setWeather(data);
              setLastCity(data.city);
            } catch (err) {
              console.error('Auto location failed:', err);
            } finally {
              setIsLoading(false);
            }
          },
          () => {
            console.log('Geolocation permission denied');
          }
        );
      }
    }
  }, [autoLocationAttempted]);

  const backgroundImage = getBackgroundImage(weather?.weatherType);

  return (
    <div
      className="min-h-screen transition-all duration-1000 bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>

      <div className="relative min-h-screen flex flex-col items-center justify-center p-4">
        <div className="text-center mb-8">
          <h1 className="text-6xl font-bold text-white mb-3 drop-shadow-2xl">Weather Now</h1>
          <p className="text-white/90 text-lg drop-shadow-lg">Real-time weather updates from anywhere</p>
        </div>

        <div className="mb-8">
          <SearchBar
            onSearch={handleSearch}
            onGetLocation={handleGetLocation}
            isLoading={isLoading}
          />
        </div>

        {isLoading && (
          <div className="text-white text-lg">
            <div className="flex items-center gap-3 bg-black/30 backdrop-blur-md px-6 py-4 rounded-lg">
              <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
              Loading weather data...
            </div>
          </div>
        )}

        {error && <ErrorAlert message={error} />}

        {weather && !isLoading && <WeatherCard weather={weather} />}

        {!weather && !isLoading && !error && (
          <div className="text-center text-white max-w-md bg-black/30 backdrop-blur-md p-6 rounded-xl">
            <p className="text-lg drop-shadow-lg">Search for a city or use your location to get started</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
