import React, { useState } from 'react';
import { useCamera } from '../hooks/useCamera';
import { useHandDetection } from '../hooks/useHandDetection';
import CameraView from '../components/CameraView';
import BlurOverlay from '../components/BlurOverlay';
import StatusIndicator from '../components/StatusIndicator';
import ControlPanel from '../components/ControlPanel';
import LoadingScreen from '../components/LoadingScreen';

const Home = () => {
  // State for user controls
  const [blurEnabled, setBlurEnabled] = useState(true);
  const [blurIntensity, setBlurIntensity] = useState(20);

  // Camera Hook
  const { videoRef, stream, error: cameraError, isLoading: cameraLoading } = useCamera();

  // Detection Hook
  // Only run detection if camera stream is active
  const { 
    peaceDetected, 
    confidence, 
    fps, 
    modelLoaded, 
    detectionError 
  } = useHandDetection(videoRef, blurEnabled);

  // Determine final blur state
  // Blur is active ONLY IF: User enabled it AND Peace sign is detected
  const isBlurActive = blurEnabled && peaceDetected;

  // Loading State
  if (cameraLoading || !modelLoaded) {
    return <LoadingScreen message={!modelLoaded ? "Loading AI Hand Detection Model..." : "Accessing Camera..."} />;
  }

  // Error State
  if (cameraError || detectionError) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-dark text-white p-4 text-center">
        <h1 className="text-2xl font-bold text-red-500 mb-2">System Error</h1>
        <p className="text-gray-300">{cameraError || detectionError}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-4 px-4 py-2 bg-primary rounded hover:bg-blue-600 transition"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden">
      {/* Main Camera View */}
      <CameraView ref={videoRef} />

      {/* Blur Overlay Layer */}
      <BlurOverlay isActive={isBlurActive} intensity={blurIntensity} />

      {/* UI Layers */}
      <StatusIndicator 
        cameraActive={!!stream}
        handDetected={confidence > 0}
        isPeace={peaceDetected}
        blurActive={isBlurActive}
        fps={fps}
        confidence={confidence}
      />

      <ControlPanel 
        blurEnabled={blurEnabled}
        setBlurEnabled={setBlurEnabled}
        blurIntensity={blurIntensity}
        setBlurIntensity={setBlurIntensity}
      />
    </div>
  );
};

export default Home;