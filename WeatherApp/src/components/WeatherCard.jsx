import { Cloud, Sun, CloudRain, Snowflake, CloudLightning, CloudFog } from 'lucide-react';

export const WeatherCard = ({ weather }) => {
  const { city, temperature, description, weatherType, humidity, windSpeed } = weather;

  const getWeatherIcon = (type) => {
    switch (type) {
      case 'clear':
        return <Sun className="w-10 h-10 text-yellow-400" />;
      case 'rain':
        return <CloudRain className="w-10 h-10 text-blue-300" />;
      case 'snow':
        return <Snowflake className="w-10 h-10 text-blue-100" />;
      case 'clouds':
        return <Cloud className="w-10 h-10 text-gray-300" />;
      case 'thunderstorm':
        return <CloudLightning className="w-10 h-10 text-yellow-200" />;
      case 'mist':
        return <CloudFog className="w-10 h-10 text-gray-400" />;
      default:
        return <Cloud className="w-10 h-10 text-gray-200" />;
    }
  };

  return (
    <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6 text-center text-white shadow-xl max-w-sm animate-fade-in">
      <div className="flex flex-col items-center gap-3">
        {getWeatherIcon(weatherType)}
        <h2 className="text-3xl font-bold">{city}</h2>
        <p className="text-5xl font-semibold">{Math.round(temperature)}°C</p>
        <p className="capitalize text-lg opacity-90">{description}</p>

        <div className="mt-4 flex justify-center gap-6 text-sm opacity-80">
          <div>
            <p>💧 Humidity</p>
            <p>{humidity}%</p>
          </div>
          <div>
            <p>💨 Wind</p>
            <p>{windSpeed} m/s</p>
          </div>
        </div>
      </div>
    </div>
  );
};
