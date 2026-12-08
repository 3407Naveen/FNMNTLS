'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface WordSwapHeadlineProps {
  lineA: string;
  lineB: string;
}

export default function WordSwapHeadline({ lineA, lineB }: WordSwapHeadlineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const wordsARef = useRef<(HTMLSpanElement | null)[]>([]);
  const wordsBRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          pin: false,
        }
      });

      // Pause state at start (0 to 0.25)
      tl.to({}, { duration: 0.25 })
        .to(wordsARef.current, {
          yPercent: -100,
          stagger: 0.04,
          ease: 'power2.inOut',
          duration: 0.5,
        })
        .to(wordsBRef.current, {
          yPercent: 0,
          stagger: 0.04,
          ease: 'power2.inOut',
          duration: 0.5,
        }, '<')
        // Pause state at end (0.75 to 1.0)
        .to({}, { duration: 0.25 });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const wordsA = lineA.split(' ');
  const wordsB = lineB.split(' ');

  return (
    <div 
      ref={containerRef} 
      style={{ height: '130vh', position: 'relative' }}
      aria-label={`${lineA} / ${lineB}`}
    >
      <div 
        style={{ 
          height: '100vh', 
          position: 'sticky', 
          top: 0, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          overflow: 'hidden'
        }}
      >
        <div style={{ position: 'relative', display: 'inline-block', width: '100%', maxWidth: '900px' }}>
          <div className="headline-lg" style={{ position: 'absolute', top: 0, left: 0, right: 0, display: 'flex', gap: '0.3em', flexWrap: 'wrap', justifyContent: 'center' }} aria-hidden="true">
            {wordsA.map((word, i) => (
              <span key={`a-${i}`} style={{ overflow: 'hidden', display: 'inline-block' }}>
                <span 
                  ref={(el) => {
                    wordsARef.current[i] = el;
                  }} 
                  style={{ display: 'inline-block' }}
                >
                  {word}
                </span>
              </span>
            ))}
          </div>
          
          <div className="headline-lg" style={{ display: 'flex', gap: '0.3em', flexWrap: 'wrap', justifyContent: 'center' }} aria-hidden="true">
            {wordsB.map((word, i) => (
              <span key={`b-${i}`} style={{ overflow: 'hidden', display: 'inline-block' }}>
                <span 
                  ref={(el) => {
                    wordsBRef.current[i] = el;
                  }} 
                  style={{ display: 'inline-block', transform: 'translateY(100%)' }}
                >
                  {word}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
