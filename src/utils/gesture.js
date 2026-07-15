import { LANDMARKS } from './constants';

/**
 * Mengecek apakah jari tertentu dalam keadaan "UP" (terangkat)
 * Logika: Tip jari harus lebih tinggi (y lebih kecil) daripada PIP joint
 */
const isFingerUp = (landmarks, tipIdx, pipIdx) => {
  return landmarks[tipIdx].y < landmarks[pipIdx].y;
};

/**
 * Deteksi Gesture Peace Sign (✌️)
 * Syarat:
 * 1. Index Finger UP
 * 2. Middle Finger UP
 * 3. Ring Finger DOWN
 * 4. Pinky Finger DOWN
 */
export const detectPeaceSign = (landmarks) => {
  if (!landmarks || landmarks.length === 0) return false;

  const indexUp = isFingerUp(landmarks, LANDMARKS.INDEX_TIP, LANDMARKS.INDEX_PIP);
  const middleUp = isFingerUp(landmarks, LANDMARKS.MIDDLE_TIP, LANDMARKS.MIDDLE_PIP);
  const ringDown = !isFingerUp(landmarks, LANDMARKS.RING_TIP, LANDMARKS.RING_PIP);
  const pinkyDown = !isFingerUp(landmarks, LANDMARKS.PINKY_TIP, LANDMARKS.PINKY_PIP);

  return indexUp && middleUp && ringDown && pinkyDown;
};