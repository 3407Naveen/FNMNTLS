'use client';

import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WORK } from '@/data/content';
import SectionHeader from '@/components/SectionHeader';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const EASE_OUT = 'expo.out';

interface CaseStudy {
  id: string;
  client: string;
  industry: string;
  result: string;
  description: string;
  services: string[];
  color: string;
}

export default function FeaturedWork() {
  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeWork, setActiveWork] = useState<CaseStudy | null>(null);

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

      if (gridRef.current) {
        const cards = gsap.utils.toArray(gridRef.current.children);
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
              trigger: gridRef.current,
              start: 'top 85%',
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (activeWork) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeWork]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, cardElement: HTMLDivElement | null) => {
    if (!cardElement || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = cardElement.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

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
    <section id="work" className="section" ref={containerRef}>
      <div className="container">
        <div className="content-container">
          <div ref={headerRef}>
            <SectionHeader
              number={WORK.number}
              label={WORK.label}
            />
          </div>

          <div className="work-grid" ref={gridRef}>
            {WORK.cases.map((item, index: number) => {
              const cardRef = React.createRef<HTMLDivElement>();
              return (
                <div
                  key={item.id}
                  ref={cardRef}
                  className="work-card"
                  onMouseMove={(e) => handleMouseMove(e, cardRef.current)}
                  onMouseLeave={() => handleMouseLeave(cardRef.current)}
                  onClick={() => setActiveWork(item)}
                >
                  <div className="work-card-bg" style={{ background: `linear-gradient(135deg, ${item.color}, #0A0A0A)` }}></div>
                  <div className="work-card-content">
                    <div className="work-card-industry">{item.industry}</div>
                    <h3 className="work-card-client">{item.client}</h3>
                    <div className="work-card-result">{item.result}</div>
                    <div className="work-card-tags">
                      {item.services.map((svc, i) => (
                        <span key={i} className="work-tag">{svc}</span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {activeWork && (
        <div className="case-study-overlay" onClick={() => setActiveWork(null)}>
          <div className="case-study-content" onClick={(e) => e.stopPropagation()}>
            <button className="case-study-close" onClick={() => setActiveWork(null)}>
              ✕
            </button>
            <div className="work-card-industry">{activeWork.industry}</div>
            <h2 className="work-card-client headline-md">{activeWork.client}</h2>
            <div className="work-card-result" style={{ marginBottom: '24px', fontSize: '1.25rem', color: '#F5F5F5' }}>
              {activeWork.result}
            </div>
            <p style={{ color: '#C0C0C0', lineHeight: 1.6, marginBottom: '24px' }}>
              {activeWork.description}
            </p>
            <div className="work-card-tags">
              {activeWork.services.map((svc, i) => (
                <span key={i} className="work-tag">{svc}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
