import { useState, useEffect, useRef } from 'react';

export const useCamera = () => {
  const [stream, setStream] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const videoRef = useRef(null);

  useEffect(() => {
    let activeStream = null;

    const startCamera = async () => {
      try {
        setIsLoading(true);
        activeStream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 1280 },
            height: { ideal: 720 },
            facingMode: "user",
          },
          audio: false,
        });

        setStream(activeStream);
        setError(null);
      } catch (err) {
        console.error("Camera access error:", err);
        if (err.name === 'NotAllowedError') {
          setError("Permission denied. Please allow camera access.");
        } else if (err.name === 'NotFoundError') {
          setError("No camera found. Please connect a webcam.");
        } else {
          setError(`Camera error: ${err.message}`);
        }
      } finally {
        setIsLoading(false);
      }
    };

    startCamera();

    return () => {
      if (activeStream) {
        activeStream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // Attach stream ke video element
  useEffect(() => {
    const video = videoRef.current;
    if (video && stream) {
      video.srcObject = stream;
      
      video.onloadedmetadata = () => {
        video.play()
          .then(() => {
            console.log("Video stream attached successfully");
          })
          .catch(e => {
            if (e.name !== 'AbortError') {
              console.error("Video play error:", e);
            }
          });
      };
    }
  }, [stream]);

  return { videoRef, stream, error, isLoading };
};