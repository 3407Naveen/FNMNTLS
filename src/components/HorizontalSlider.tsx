'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface SlideItem {
  caption: string;
}

interface HorizontalSliderProps {
  slides: SlideItem[];
}

export default function HorizontalSlider({ slides }: HorizontalSliderProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!wrapperRef.current || !trackRef.current || slides.length === 0) return;

    const track = trackRef.current;
    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const getScrollDistance = () => (slides.length - 1) * window.innerWidth;

      const tween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: 'none',
      });

      ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: 'top top',
        end: () => '+=' + getScrollDistance(),
        pin: true,
        pinSpacing: true,
        animation: tween,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      });
    });

    return () => mm.revert();
  }, [slides]);

  return (
    <div ref={wrapperRef} className="horizontal-slider-wrapper">
      {/* Layer 1: Charcoal Background (z-index: 1) */}
      <div className="horizontal-bg-charcoal" aria-hidden="true" />

      {/* Layer 2: Horizontal Track + Panels (z-index: 2) */}
      <div
        ref={trackRef}
        className="horizontal-slider-track"
        style={{ width: `${slides.length * 100}vw` }}
      >
        {slides.map((slide, index) => {
          const num = (index + 1).toString().padStart(2, '0');
          return (
            <div key={index} className="horizontal-slide">
              <div className="horizontal-slide-inner">
                <div className="horizontal-slide-number">{num}</div>
                <div className="horizontal-slide-caption">
                  <p>{slide.caption}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Layer 3: Sibling Vertical Text Animation (z-index: 3) */}
      <div className="horizontal-vertical-text" aria-hidden="true">
        <span>FNMNTLS</span>
        <span>CREATIVE</span>
        <span>MOVEMENT</span>
      </div>
    </div>
  );
}
