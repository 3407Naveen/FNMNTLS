'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from '@/components/SectionHeader';
import { CONTACT, SITE } from '@/data/content';
import ContactForm from '@/components/ContactForm';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const EASE_OUT = 'expo.out';

export default function Contact() {
  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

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

      if (contentRef.current) {
        const children = gsap.utils.toArray(contentRef.current.children);
        gsap.fromTo(children,
          { opacity: 0, y: 24, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: EASE_OUT,
            stagger: 0.1,
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 85%',
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" className="section" ref={containerRef}>
      <div className="container">
        <div className="content-container">
          <div ref={headerRef}>
            <SectionHeader
              number={CONTACT.number}
              label={CONTACT.label}
            />
          </div>

          <div className="contact-grid" ref={contentRef}>
            <div className="contact-info">
              <h2 className="headline-md" style={{ marginBottom: '1.5rem' }}>{CONTACT.headline}</h2>
              <p className="body-lg" style={{ color: 'var(--color-silver)', marginBottom: '2.5rem', maxWidth: '440px' }}>
                {CONTACT.sub}
              </p>
              
              <div>
                <span className="section-label" style={{ display: 'block', marginBottom: '0.5rem' }}>DIRECT EMAIL</span>
                <a href={`mailto:${SITE.email}`} className="headline-sm" style={{ color: 'var(--color-white)' }}>
                  {SITE.email}
                </a>
              </div>
            </div>

            <div className="contact-form-container">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
