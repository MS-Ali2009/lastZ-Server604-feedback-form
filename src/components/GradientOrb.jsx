import React from 'react';

const GradientOrb = ({ position = 'top-left', color, size = '40%' }) => {
  const positionStyles = {
    'top-left': { top: '-10%', left: '-10%' },
    'bottom-right': { bottom: '-10%', right: '-10%' },
  };

  return (
    <div
      style={{
        position: 'absolute',
        ...positionStyles[position],
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color}, transparent 70%)`,
        filter: 'blur(100px)',
      }}
    />
  );
};

export default GradientOrb;
