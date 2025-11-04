import { useState } from 'react';
import { Search, MapPin } from 'lucide-react';

export const SearchBar = ({ onSearch, onGetLocation, isLoading }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name..."
            disabled={isLoading}
            className="w-full px-4 py-3 pr-12 rounded-lg bg-white/20 backdrop-blur-md border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all disabled:opacity-50"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
        </div>
        <button
          type="submit"
          disabled={isLoading || !city.trim()}
          className="px-6 py-3 bg-white/20 backdrop-blur-md border border-white/30 rounded-lg text-white font-medium hover:bg-white/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Search
        </button>
        <button
          type="button"
          onClick={onGetLocation}
          disabled={isLoading}
          className="px-4 py-3 bg-white/20 backdrop-blur-md border border-white/30 rounded-lg text-white hover:bg-white/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          title="Use my location"
        >
          <MapPin className="w-5 h-5" />
        </button>
      </div>
    </form>
  );
};
