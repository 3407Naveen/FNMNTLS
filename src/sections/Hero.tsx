'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import WordSwapHeadline from '@/components/WordSwapHeadline';
import dynamic from 'next/dynamic';
import HorizontalSlider from '@/components/HorizontalSlider';

const ButterflyHero3D = dynamic(() => import('@/components/ButterflyHero3D'), {
  ssr: false,
});
import { HERO } from '@/data/content';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const EASE_OUT = 'expo.out';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const subCopyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;

    const ctx = gsap.context(() => {
      const revealElements = [eyebrowRef.current, subCopyRef.current];
      
      gsap.fromTo(revealElements, 
        { opacity: 0, y: 24, scale: 0.96 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1, 
          duration: 0.8, 
          ease: EASE_OUT, 
          stagger: 0.15,
          delay: 0.3,
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Transform slider captions to match expected interface
  const slides = HERO.sliderCaptions.map((caption) => ({ caption }));

  return (
    <section ref={heroRef} className="hero">
      <div
        className="container"
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: '6vh',
          paddingBottom: '4vh',
        }}
      >
        <ButterflyHero3D />

        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <p ref={eyebrowRef} className="eyebrow" style={{ display: 'inline-block', marginBottom: 0 }}>
            {HERO.eyebrow}
          </p>
        </div>

        <div ref={subCopyRef} className="hero-sub" style={{ maxWidth: '680px', margin: '2rem auto 3rem', textAlign: 'center' }}>
          <p className="body-lg">
            {HERO.sub}
          </p>

          <div className="hero-ctas">
            {HERO.ctas.map((cta, i) => (
              <a
                key={cta.href}
                href={cta.href}
                className={`btn ${i === 0 ? 'btn-primary' : 'btn-secondary'}`}
              >
                {cta.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <HorizontalSlider slides={slides} />
    </section>
  );
}
