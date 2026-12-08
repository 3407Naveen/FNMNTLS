'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from '@/components/SectionHeader';
import { WHY } from '@/data/content';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const EASE_OUT = 'expo.out';

export default function WhyFnmntls() {
  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(headerRef.current,
          { opacity: 0, y: 24, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: EASE_OUT,
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 85%',
            },
          }
        );
      }

      if (listRef.current) {
        const items = gsap.utils.toArray(listRef.current.children);
        gsap.fromTo(items,
          { opacity: 0, y: 24, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: EASE_OUT,
            stagger: 0.1,
            scrollTrigger: {
              trigger: listRef.current,
              start: 'top 85%',
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="why" className="section" ref={containerRef}>
      <div className="container">
        <div className="content-container">
          <div ref={headerRef}>
            <SectionHeader
              number={WHY.number}
              label={WHY.label}
              title={WHY.headline}
            />
          </div>

          <div className="why-list" ref={listRef}>
            {WHY.points.map((item, index) => (
              <div key={index} className="why-item">
                <div className="why-bullet"></div>
                <div>
                  <h3 className="why-title headline-md">{item.title}</h3>
                  <p className="why-description">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
