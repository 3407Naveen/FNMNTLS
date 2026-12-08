'use client';

import { useState, useCallback } from 'react';

export default function SoundOverlay() {
  const [visible, setVisible] = useState(true);

  const handleClick = useCallback(() => {
    setVisible(false);
    // Sound would be enabled here via SoundManager
    // For now, we just dismiss the overlay
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`sound-overlay ${!visible ? 'hidden' : ''}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label="Click to enable sound"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') handleClick();
      }}
    >
      <div className="sound-overlay-content">
        <div className="sound-icon">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
          </svg>
        </div>
        <div>
          <p className="body-md" style={{ color: 'var(--color-white)' }}>
            Click anywhere to enter
          </p>
          <p className="body-sm" style={{ marginTop: '0.5rem' }}>
            This experience includes ambient sound
          </p>
        </div>
      </div>
    </div>
  );
}
