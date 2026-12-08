'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface MaskImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function MaskImage({ src, alt, className = '' }: MaskImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className={`mask-frame ${className}`} ref={containerRef} style={{ overflow: 'hidden' }}>
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.15)' }}
      />
    </div>
  );
}
