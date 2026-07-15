import { HandLandmarker, FilesetResolver } from "@mediapipe/tasks-vision";
import { MEDIAPIPE_MODEL_URL } from "../utils/constants";

let handLandmarker = null;
let initializationPromise = null;

export const initMediaPipe = async () => {
  if (handLandmarker) return handLandmarker;
  
  if (initializationPromise) return initializationPromise;

  initializationPromise = (async () => {
    try {
      const filesetResolver = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"
      );

      handLandmarker = await HandLandmarker.createFromOptions(filesetResolver, {
        baseOptions: {
          modelAssetPath: MEDIAPIPE_MODEL_URL,
          delegate: "GPU", // Use GPU for performance
        },
        runningMode: "VIDEO",
        numHands: 1, // Optimize for single hand detection as per prompt logic
        minHandDetectionConfidence: 0.5,
        minHandPresenceConfidence: 0.5,
        minTrackingConfidence: 0.5,
      });
      
      console.log("MediaPipe Hand Landmarker initialized successfully.");
      return handLandmarker;
    } catch (error) {
      console.error("Failed to initialize MediaPipe:", error);
      throw error;
    }
  })();

  return initializationPromise;
};

export const getHandLandmarker = () => handLandmarker;