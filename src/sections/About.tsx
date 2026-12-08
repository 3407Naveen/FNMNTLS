'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CountUpStat } from '@/components/CountUpStat';
import SectionHeader from '@/components/SectionHeader';
import { ABOUT } from '@/data/content';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const EASE_OUT = 'expo.out';

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const elements = contentRef.current?.children;
      if (elements) {
        gsap.fromTo(
          elements,
          { opacity: 0, y: 24, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: EASE_OUT,
            stagger: 0.12,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="section" ref={sectionRef}>
      <div className="container">
        <div className="content-container" ref={contentRef}>
          <SectionHeader
            number={ABOUT.number}
            label={ABOUT.label}
            title={ABOUT.headline}
            description={ABOUT.body}
          />
          
          <div className="stat-row">
            {ABOUT.stats?.map((stat: { value: number; suffix: string; label: string }, index: number) => (
              <CountUpStat
                key={index}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
