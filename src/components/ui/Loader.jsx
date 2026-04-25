import React from 'react';
import { WiCloudy } from 'react-icons/wi';

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="relative">
        <div className="w-16 h-16 sm:w-20 sm:h-20 border-4 border-white/20 rounded-full"></div>
        <div className="absolute top-0 left-0 w-16 h-16 sm:w-20 sm:h-20 border-4 border-t-blue-500 border-r-purple-500 border-b-transparent border-l-transparent rounded-full animate-spin"></div>
        <WiCloudy className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-2xl sm:text-3xl animate-pulse" />
      </div>
      <p className="text-white text-sm sm:text-base font-semibold animate-pulse">
        Fetching weather data...
      </p>
    </div>
  );
};

export default Loader;