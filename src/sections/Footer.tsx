'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FOOTER, SITE } from '@/data/content';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const EASE_OUT = 'expo.out';

export default function Footer() {
  const containerRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (gridRef.current) {
        const columns = gsap.utils.toArray(gridRef.current.children);
        gsap.fromTo(columns,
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
              start: 'top 90%',
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer className="footer" ref={containerRef}>
      <div className="container">
        <div className="footer-grid" ref={gridRef}>
          <div>
            <img
              src="/logo-transparent.png"
              alt={SITE.name}
              style={{ height: '72px', width: 'auto', objectFit: 'contain', marginBottom: '1.5rem', display: 'block' }}
            />
            <h2 className="footer-tagline">
              {SITE.tagline.split('.')[0]}.<br />
              {SITE.tagline.split('.')[1]?.trim()}.
            </h2>
          </div>

          {FOOTER.columns.map((col, i) => (
            <div key={i}>
              <h4 className="footer-col-title">{col.title}</h4>
              <ul className="footer-links">
                {col.links.map((link, j) => (
                  <li key={j}>
                    <a href={link.href} className="footer-link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-legal">
          <span>© {SITE.year} {SITE.name}. All rights reserved.</span>
          <span>Full-service creative & growth agency</span>
        </div>
      </div>
    </footer>
  );
}
