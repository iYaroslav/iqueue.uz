import { motion, AnimatePresence } from 'framer-motion';
import React from 'react';

export default function MorphPlayPause({
  playing,
  size = 20,
  strokeWidth = 2,
  onClick,
  className,
  titlePlay = 'Play',
  titlePause = 'Pause',
}) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={playing}
      aria-label={playing ? titlePause : titlePlay}
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        lineHeight: 0,
        color: '#fff'
      }}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" role="img" aria-hidden="true">
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="0.8" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="
                1 0 0 0 0
                0 1 0 0 0
                0 0 1 0 0
                0 0 0 18 -8"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>

        <g filter="url(#goo)">
          <AnimatePresence initial={false} mode="popLayout">
            {!playing && (
              <motion.path
                key="play"
                {...common}
                d="M8 6 L8 18 L18 12 Z"
                initial={{ opacity: 0, scale: 0.8, rotate: -10, pathLength: 0.6 }}
                animate={{ opacity: 1, scale: 1, rotate: 0, pathLength: 1 }}
                exit={{ opacity: 0, scale: 0.7, rotate: 10, pathLength: 0.6 }}
                transition={{ type: 'tween', duration: 0.5, ease: 'linear' }}
              />
            )}
          </AnimatePresence>

          <AnimatePresence initial={false} mode="popLayout">
            {playing && (
              <motion.g
                key="pause"
                initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.7, rotate: -10 }}
                transition={{ type: 'tween', duration: 0.5, ease: 'linear' }}
              >
                <motion.line {...common} x1="9" y1="6" x2="9" y2="18" />
                <motion.line {...common} x1="15" y1="6" x2="15" y2="18" />
              </motion.g>
            )}
          </AnimatePresence>
        </g>
      </svg>
    </button>
  );
}
