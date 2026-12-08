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
    if (!wrapperRef.current || !trackRef.current) return;

    const track = trackRef.current;
    
    const ctx = gsap.context(() => {
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth);
      
      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: 'none'
      });

      ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: 'top top',
        end: () => `+=${track.scrollWidth - window.innerWidth}`,
        pin: true,
        animation: tween,
        scrub: 1,
        invalidateOnRefresh: true
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, [slides]);

  return (
    <div ref={wrapperRef} className="horizontal-slider-wrapper" style={{ overflow: 'hidden' }}>
      <div 
        ref={trackRef} 
        className="horizontal-slider-track" 
        style={{ display: 'flex', width: `${slides.length * 85}vw`, height: '100vh' }}
      >
        {slides.map((slide, index) => {
          const num = (index + 1).toString().padStart(2, '0');
          return (
            <div key={index} className="horizontal-slide" style={{ width: '85vw', height: '100%', flexShrink: 0, position: 'relative' }}>
              <div className="horizontal-slide-inner" style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div className="horizontal-slide-number" style={{ position: 'absolute', opacity: 0.1, fontSize: '20vw', fontWeight: 'bold', zIndex: 0 }}>
                  {num}
                </div>
                <div className="horizontal-slide-visual" style={{ width: '60%', height: '60%', background: '#333', zIndex: 1 }}>
                  {/* Visual content placeholder */}
                </div>
                <div className="horizontal-slide-caption" style={{ position: 'absolute', bottom: '10%', left: '10%', zIndex: 2 }}>
                  {slide.caption}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
