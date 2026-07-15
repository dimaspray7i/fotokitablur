import React from 'react';

const LoadingScreen = ({ message }) => (
  <div className="fixed inset-0 bg-dark flex flex-col items-center justify-center z-50 text-white">
    <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
    <h2 className="text-xl font-semibold tracking-wide">{message}</h2>
    <p className="text-gray-400 mt-2 text-sm">Initializing Neural Networks...</p>
  </div>
);

export default LoadingScreen;