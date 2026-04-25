import React from 'react';

const Input = ({ 
  value, 
  onChange, 
  placeholder, 
  type = 'text',
  className = '',
  onKeyPress
}) => {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      onKeyPress={onKeyPress}
      placeholder={placeholder}
      className={`
        w-full px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl
        border border-white/20 text-white placeholder-white/60
        focus:outline-none focus:border-white/40 focus:ring-2 focus:ring-white/20
        transition-all duration-300 text-sm sm:text-base
        ${className}
      `}
    />
  );
};

export default Input;