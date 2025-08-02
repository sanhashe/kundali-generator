
import React, { useEffect, useRef } from 'react';

export const StarField = () => {
  const starfieldRef = useRef(null);

  useEffect(() => {
    const starfield = starfieldRef.current;
    if (!starfield) return;

    // Create stars
    for (let i = 0; i < 100; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 100 + '%';
      star.style.width = Math.random() * 3 + 1 + 'px';
      star.style.height = star.style.width;
      star.style.animationDelay = Math.random() * 2 + 's';
      star.style.animationDuration = (Math.random() * 3 + 2) + 's';
      starfield.appendChild(star);
    }

    return () => {
      if (starfield) {
        starfield.innerHTML = '';
      }
    };
  }, []);

  return <div ref={starfieldRef} className="starfield" />;
};
