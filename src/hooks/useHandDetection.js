import { useState, useEffect, useRef, useCallback } from 'react';
import { initMediaPipe, getHandLandmarker } from '../services/mediapipe';
import { detectPeaceSign } from '../utils/gesture';

export const useHandDetection = (videoRef, isEnabled) => {
  const [peaceDetected, setPeaceDetected] = useState(false);
  const [confidence, setConfidence] = useState(0);
  const [fps, setFps] = useState(0);
  const [modelLoaded, setModelLoaded] = useState(false);
  const [detectionError, setDetectionError] = useState(null);
  
  const requestRef = useRef();
  const lastTimeRef = useRef();
  const frameCountRef = useRef(0);

  useEffect(() => {
    const loadModel = async () => {
      try {
        await initMediaPipe();
        setModelLoaded(true);
      } catch (err) {
        setDetectionError("Failed to load AI Model.");
      }
    };
    loadModel();
  }, []);

  const detect = useCallback((timestamp) => {
    if (!isEnabled || !modelLoaded || !videoRef.current) {
      requestRef.current = requestAnimationFrame(detect);
      return;
    }

    const video = videoRef.current;
    
    if (video.readyState < 2) {
      requestRef.current = requestAnimationFrame(detect);
      return;
    }

    const landmarker = getHandLandmarker();
    if (!landmarker) {
      requestRef.current = requestAnimationFrame(detect);
      return;
    }

    try {
      const results = landmarker.detectForVideo(video, timestamp);

      let isPeace = false;
      let currentConfidence = 0;

      if (results.landmarks && results.landmarks.length > 0) {
        const landmarks = results.landmarks[0];
        currentConfidence = results.detections ? results.detections[0].categories[0].score : 0;
        
        isPeace = detectPeaceSign(landmarks);
      }

      setPeaceDetected(isPeace);
      setConfidence(currentConfidence);

      if (lastTimeRef.current !== undefined) {
        const deltaTime = timestamp - lastTimeRef.current;
        frameCountRef.current++;
        
        if (deltaTime >= 1000) {
          setFps(frameCountRef.current);
          frameCountRef.current = 0;
          lastTimeRef.current = timestamp;
        }
      } else {
        lastTimeRef.current = timestamp;
      }

    } catch (err) {
      console.error("Detection error:", err);
    }

    requestRef.current = requestAnimationFrame(detect);
  }, [isEnabled, modelLoaded, videoRef]);

  useEffect(() => {
    requestRef.current = requestAnimationFrame(detect);
    return () => cancelAnimationFrame(requestRef.current);
  }, [detect]);

  return { peaceDetected, confidence, fps, modelLoaded, detectionError };
};