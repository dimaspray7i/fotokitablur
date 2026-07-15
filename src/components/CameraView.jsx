import React, { forwardRef, useEffect, useRef } from 'react';

const CameraView = forwardRef(({ className, ...props }, ref) => {
  const canvasRef = useRef(null);
  const videoRef = useRef(null);

  // Pass videoRef ke parent
  useEffect(() => {
    if (ref) {
      if (typeof ref === 'function') {
        ref(videoRef.current);
      } else {
        ref.current = videoRef.current;
      }
    }
  }, [ref]);

  // Render video ke canvas setiap frame
  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    
    if (!video || !canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;

    const render = () => {
      if (video.readyState >= 2) {
        // Set canvas size sesuai video
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        
        // Gambar video ke canvas TANPA transform
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      }
      animationId = requestAnimationFrame(render);
    };

    video.addEventListener('loadedmetadata', () => {
      render();
    });

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className={`relative w-full h-full overflow-hidden bg-black ${className}`}>
      {/* Video element (hidden, hanya untuk capture stream) */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="hidden" // Sembunyikan video element
      />
      
      {/* Canvas yang menampilkan video tanpa mirror */}
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover"
        style={{
          transform: 'none !important',
          WebkitTransform: 'none !important',
          MozTransform: 'none !important',
          msTransform: 'none !important'
        }}
      />
    </div>
  );
});

CameraView.displayName = 'CameraView';
export default CameraView;