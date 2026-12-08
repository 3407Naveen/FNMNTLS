'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from '@/components/SectionHeader';
import { SERVICES } from '@/data/content';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const EASE_OUT = 'expo.out';

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.service-card') as HTMLElement[];
      
      cards.forEach((card) => {
        const elements = card.querySelectorAll('.service-content > *');
        gsap.fromTo(
          elements,
          { opacity: 0, y: 24, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: EASE_OUT,
            stagger: 0.1,
            scrollTrigger: {
              trigger: card,
              start: 'top 75%',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" className="section" ref={sectionRef}>
      <div className="container">
        <div className="content-container">
          <SectionHeader
            number={SERVICES.number}
            label={SERVICES.label}
          />
          
          <div className="service-section">
            {SERVICES.cards.map((service, index: number) => (
              <div key={index} className="service-card">
                <div className="service-number">
                  {service.number}
                </div>
                <div className="service-content">
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description body-lg">{service.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="service-closer" style={{ marginTop: 'var(--space-xl)', textAlign: 'center' }}>
            <p className="headline-md" style={{ color: 'var(--color-silver-light)' }}>
              {SERVICES.closer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
