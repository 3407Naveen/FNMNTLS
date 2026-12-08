'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from '@/components/SectionHeader';
import { TESTIMONIALS } from '@/data/content';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const EASE_OUT = 'expo.out';

export default function Testimonials() {
  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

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

      if (sliderRef.current) {
        const cards = gsap.utils.toArray(sliderRef.current.children);
        gsap.fromTo(cards,
          { opacity: 0, y: 24, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: EASE_OUT,
            stagger: 0.1,
            scrollTrigger: {
              trigger: sliderRef.current,
              start: 'top 85%',
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, cardElement: HTMLDivElement | null) => {
    if (!cardElement || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = cardElement.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    gsap.to(cardElement, {
      rotateX,
      rotateY,
      duration: 0.4,
      ease: 'power2.out',
      transformPerspective: 1000,
    });
  };

  const handleMouseLeave = (cardElement: HTMLDivElement | null) => {
    if (!cardElement || window.matchMedia('(pointer: coarse)').matches) return;
    gsap.to(cardElement, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: EASE_OUT,
    });
  };

  return (
    <section id="testimonials" className="section" ref={containerRef}>
      <div className="container">
        <div className="content-container">
          <div ref={headerRef}>
            <SectionHeader
              number={TESTIMONIALS.number}
              label={TESTIMONIALS.label}
            />
          </div>
        </div>

        <div className="testimonial-slider" ref={sliderRef}>
          {TESTIMONIALS.quotes.map((item, index) => {
            const cardRef = React.createRef<HTMLDivElement>();
            return (
              <div 
                key={index} 
                ref={cardRef}
                className="testimonial-card"
                onMouseMove={(e) => handleMouseMove(e, cardRef.current)}
                onMouseLeave={() => handleMouseLeave(cardRef.current)}
              >
                <p className="testimonial-quote">{item.text}</p>
                <div className="testimonial-author-info">
                  <div className="testimonial-author">{item.author}</div>
                  <div className="testimonial-role">{item.role}, {item.company}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
