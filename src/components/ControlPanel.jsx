import React from 'react';
import { Settings, Power } from 'lucide-react';

const ControlPanel = ({ 
  blurEnabled, 
  setBlurEnabled, 
  blurIntensity, 
  setBlurIntensity 
}) => {
  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-surface/90 backdrop-blur-xl border border-gray-700 p-4 rounded-2xl shadow-2xl z-30 w-[90%] max-w-md flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-gray-700 pb-2">
        <div className="flex items-center gap-2 text-white font-semibold">
          <Settings size={18} className="text-primary" />
          <span>Control Panel</span>
        </div>
      </div>

      {/* Toggle Master Switch */}
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-300">AI Blur System</span>
        <button 
          onClick={() => setBlurEnabled(!blurEnabled)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${blurEnabled ? 'bg-primary' : 'bg-gray-600'}`}
        >
          <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${blurEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
        </button>
      </div>

      {/* Intensity Slider */}
      <div className="flex flex-col gap-1">
        <div className="flex justify-between text-xs text-gray-400">
          <span>Blur Intensity</span>
          <span>{blurIntensity}px</span>
        </div>
        <input 
          type="range" 
          min="0" 
          max="50" 
          value={blurIntensity} 
          onChange={(e) => setBlurIntensity(Number(e.target.value))}
          disabled={!blurEnabled}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary disabled:opacity-50"
        />
      </div>
    </div>
  );
};

export default ControlPanel;