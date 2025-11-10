
import React, { useState } from 'react';

interface ItineraryFormProps {
  onGenerate: (destination: string, duration: string, preferences: string) => void;
  isLoading: boolean;
  theme?: 'light' | 'dark';
}

const ItineraryForm: React.FC<ItineraryFormProps> = ({ onGenerate, isLoading, theme = 'light' }) => {
  const [destination, setDestination] = useState('');
  const [duration, setDuration] = useState('3 days');
  const [preferences, setPreferences] = useState('');
  
  const isDark = theme === 'dark';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (destination.trim()) {
      onGenerate(destination, duration, preferences);
    }
  };
  
  const popularDestinations = [
    'Paris, France',
    'Tokyo, Japan',
    'Rome, Italy',
    'Bali, Indonesia',
    'New York City, USA',
  ];

  const travelStyles = ['Relaxing', 'Adventurous', 'Cultural', 'Family-Friendly', 'Budget'];
  const foodStyles = ['Fine Dining', 'Street Food', 'Local Cuisine', 'Vegetarian', 'Cafes'];

  const handlePreferenceClick = (preference: string) => {
    setPreferences(prev => {
      if (prev.trim() === '') {
        return preference;
      }
      // Avoid adding duplicates
      if (prev.toLowerCase().includes(preference.toLowerCase())) {
          return prev;
      }
      return `${prev}, ${preference}`;
    });
  };

  const getStyleButtonClasses = (style: string) => {
    if (isDark) {
      return 'px-3 py-1 text-xs font-medium text-sky-300 bg-slate-700/50 rounded-full hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors';
    }
    // Light theme styles from image
    let colors = 'bg-slate-200 text-slate-700 hover:bg-slate-300'; // default grey
    if (['Relaxing', 'Family-Friendly', 'Fine Dining', 'Vegetarian', 'Cafes'].includes(style)) {
        colors = 'bg-sky-100 text-sky-800 hover:bg-sky-200';
    } else if (style === 'Cultural') {
        colors = 'bg-slate-300 text-slate-800 hover:bg-slate-400';
    }
    return `px-3 py-1 text-xs font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors ${colors}`;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-col space-y-4">
        <div>
          <label htmlFor="destination" className={`block text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'} mb-1`}>
            Destination
          </label>
          <input
            type="text"
            id="destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="e.g., Paris, France"
            className={`w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-sky-500 focus:border-sky-500 transition ${isDark ? 'border-slate-600 bg-slate-800/50 text-white placeholder-slate-400' : 'border-slate-300 bg-slate-100 text-slate-900 placeholder-slate-400'}`}
            required
          />
           <div className="mt-3">
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mb-2`}>Or try a popular destination:</p>
            <div className="flex flex-wrap gap-2">
              {popularDestinations.map(dest => (
                <button
                  key={dest}
                  type="button"
                  onClick={() => setDestination(dest)}
                  className={`px-3 py-1 text-xs font-medium rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors ${isDark ? 'text-sky-300 bg-slate-700/50 hover:bg-slate-700' : 'text-sky-700 bg-sky-100 hover:bg-sky-200'}`}
                >
                  {dest}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div>
          <label htmlFor="duration" className={`block text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'} mb-1`}>
            Trip Length
          </label>
          <input
            type="text"
            id="duration"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="e.g., 5 days"
            className={`w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-sky-500 focus:border-sky-500 transition ${isDark ? 'border-slate-600 bg-slate-800/50 text-white placeholder-slate-400' : 'border-slate-300 bg-slate-100 text-slate-900 placeholder-slate-400'}`}
            required
          />
        </div>
      </div>
      <div>
        <label htmlFor="preferences" className={`block text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'} mb-1`}>
          Preferences (Optional)
        </label>
        <textarea
          id="preferences"
          value={preferences}
          onChange={(e) => setPreferences(e.target.value)}
          placeholder="e.g., interested in food, culture, and photography"
          rows={3}
          className={`w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-sky-500 focus:border-sky-500 transition ${isDark ? 'border-slate-600 bg-slate-800/50 text-white placeholder-slate-400' : 'border-slate-300 bg-slate-100 text-slate-900 placeholder-slate-400'}`}
        />
        <div className="mt-4 space-y-3">
          <div>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mb-2`}>Add a travel style:</p>
            <div className="flex flex-wrap gap-2">
              {travelStyles.map(style => (
                <button
                  key={style}
                  type="button"
                  onClick={() => handlePreferenceClick(style)}
                  className={getStyleButtonClasses(style)}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mb-2`}>And food style:</p>
            <div className="flex flex-wrap gap-2">
              {foodStyles.map(style => (
                <button
                  key={style}
                  type="button"
                  onClick={() => handlePreferenceClick(style)}
                  className={getStyleButtonClasses(style)}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div>
        <button
          type="submit"
          disabled={isLoading || !destination}
          className={`w-full flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 disabled:cursor-not-allowed transition-colors ${isDark ? 'bg-sky-600 hover:bg-sky-700 disabled:bg-slate-400' : 'bg-slate-500 hover:bg-slate-600 disabled:bg-slate-400'}`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Crafting Your Itinerary...
            </>
          ) : (
            'Generate Itinerary'
          )}
        </button>
      </div>
    </form>
  );
};

export default ItineraryForm;
