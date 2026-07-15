export const MEDIAPIPE_MODEL_URL = "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";

export const GESTURE_CONFIG = {
  PEACE_THRESHOLD: 0.5, // Jarak minimal antara jari telunjuk dan tengah vs jari lain
  BLUR_TRANSITION: "0.3s ease",
};

// Landmark Indices MediaPipe Hands
export const LANDMARKS = {
  WRIST: 0,
  THUMB_CMC: 1,
  INDEX_MCP: 5,
  INDEX_PIP: 6,
  INDEX_DIP: 7,
  INDEX_TIP: 8,
  MIDDLE_MCP: 9,
  MIDDLE_PIP: 10,
  MIDDLE_DIP: 11,
  MIDDLE_TIP: 12,
  RING_MCP: 13,
  RING_PIP: 14,
  RING_DIP: 15,
  RING_TIP: 16,
  PINKY_MCP: 17,
  PINKY_PIP: 18,
  PINKY_DIP: 19,
  PINKY_TIP: 20,
};