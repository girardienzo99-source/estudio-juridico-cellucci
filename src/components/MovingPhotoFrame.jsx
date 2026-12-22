import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Clean Gallery Moving Photo Frame:
 * Pure photorealism with smooth scroll parallax, 24fps subtle Ken Burns drift,
 * and gentle cursor-reactive perspective without distracting stickers or heavy borders.
 */
export function MovingPhotoFrame({
  src,
  alt,
  aspect = 'portrait',
  kenBurns = 'gentle-zoom',
  className = ''
}) {
  const containerRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 4,
      ry: (x - 0.5) * 5,
      gx: x * 100,
      gy: y * 100
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <div
      ref={containerRef}
      className={`moving-photo-wrapper moving-photo-wrapper--${aspect} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="moving-photo-3d-stage"
        style={{
          transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
        }}
      >
        <div className="moving-photo-mask">
          <motion.div className="moving-photo-parallax" style={{ y: parallaxY }}>
            <img
              src={src}
              alt={alt}
              className={`moving-photo-img kb-${kenBurns}`}
              loading="lazy"
            />
          </motion.div>

          <div className="moving-photo-vignette" />
          <div
            className="moving-photo-glare"
            style={{
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(229, 196, 133, 0.16), transparent 60%)`
            }}
          />
        </div>
      </div>
    </div>
  );
}
