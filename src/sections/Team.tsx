'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from '@/components/SectionHeader';
import { TEAM } from '@/data/content';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const EASE_OUT = 'expo.out';

export default function Team() {
  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, cardElement: HTMLDivElement | null) => {
    if (!cardElement || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = cardElement.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -15;
    const rotateY = ((x - centerX) / centerX) * 15;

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

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2);
  };

  return (
    <section id="team" className="section" ref={containerRef}>
      <div className="container">
        <div className="content-container">
          <div ref={headerRef}>
            <SectionHeader
              number={TEAM.number}
              label={TEAM.label}
            />
          </div>

          <div className="team-grid" ref={gridRef}>
            {TEAM.members.map((member, index) => {
              const cardRef = React.createRef<HTMLDivElement>();
              return (
                <div
                  key={index}
                  ref={cardRef}
                  className="team-card"
                  onMouseMove={(e) => handleMouseMove(e, cardRef.current)}
                  onMouseLeave={() => handleMouseLeave(cardRef.current)}
                >
                  <div className="team-avatar">
                    {getInitials(member.name)}
                  </div>
                  <h3 className="team-name">{member.name}</h3>
                  <div className="team-role">{member.role}</div>
                  <div className="team-specialty">{member.specialty}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
