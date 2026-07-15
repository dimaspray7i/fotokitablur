import React from 'react';

const BlurOverlay = ({ isActive, intensity }) => {
  // If not active, we don't render the overlay div at all or make it invisible
  // But to keep transitions smooth, we keep it in DOM and toggle filter
  
  const filterStyle = isActive 
    ? `blur(${intensity}px)` 
    : 'blur(0px)';

  return (
    <div 
      className="absolute inset-0 pointer-events-none z-10 transition-all duration-300 ease-in-out"
      style={{ 
        backdropFilter: filterStyle,
        WebkitBackdropFilter: filterStyle, // Safari support
        // Fallback for older browsers if needed, though backdrop-filter is widely supported now
      }}
    >
      {/* 
        This div sits on top of the video. 
        When backdrop-filter is applied, it blurs what is behind it (the video).
      */}
    </div>
  );
};

export default BlurOverlay;