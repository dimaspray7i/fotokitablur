import React from 'react';
import { CheckCircle, XCircle, Hand, EyeOff, Eye } from 'lucide-react';

const StatusItem = ({ label, value, isActive, icon: Icon }) => (
  <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${isActive ? 'bg-green-900/30 border-green-500/50 text-green-400' : 'bg-surface border-gray-700 text-gray-400'}`}>
    <Icon size={16} />
    <div className="flex flex-col">
      <span className="text-[10px] uppercase tracking-wider opacity-70">{label}</span>
      <span className="text-xs font-bold">{value}</span>
    </div>
  </div>
);

const StatusIndicator = ({ cameraActive, handDetected, isPeace, blurActive, fps, confidence }) => {
  return (
    <div className="absolute top-4 left-4 flex flex-col gap-2 z-20 pointer-events-none">
      <StatusItem 
        label="Camera" 
        value={cameraActive ? "Active" : "Offline"} 
        isActive={cameraActive} 
        icon={cameraActive ? CheckCircle : XCircle} 
      />
      <StatusItem 
        label="Hand Detected" 
        value={handDetected ? "Yes" : "No"} 
        isActive={handDetected} 
        icon={Hand} 
      />
      <StatusItem 
        label="Gesture" 
        value={isPeace ? "Peace ✌️" : "None"} 
        isActive={isPeace} 
        icon={isPeace ? CheckCircle : XCircle} 
      />
      <StatusItem 
        label="Blur Status" 
        value={blurActive ? "ON" : "OFF"} 
        isActive={blurActive} 
        icon={blurActive ? EyeOff : Eye} 
      />
      
      {/* Stats Panel */}
      <div className="mt-2 p-2 bg-black/50 backdrop-blur-md rounded-lg border border-gray-700 text-[10px] text-gray-300 font-mono">
        <div>FPS: {fps}</div>
        <div>Conf: {(confidence * 100).toFixed(1)}%</div>
      </div>
    </div>
  );
};

export default StatusIndicator;