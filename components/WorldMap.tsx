
import React from 'react';

const WorldMap: React.FC = () => {
  return (
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{
        backgroundImage: `url(https://storage.googleapis.com/aistudio-hosting/images/8b0a3424-d421-4d37-a16f-40e1b6923c91.jpeg)`
      }}
    >
      {/* This overlay provides contrast and a vignette effect */}
      <div 
        className="absolute inset-0" 
        style={{ backgroundImage: 'radial-gradient(ellipse at center, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.6) 100%)' }}>
      </div>
    </div>
  );
};

export default WorldMap;
