'use client';

import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface CountUpStatProps {
  value: number;
  suffix: string;
  label: string;
}

export function CountUpStat({ value, suffix, label }: CountUpStatProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const counter = { val: 0 };
      gsap.to(counter, {
        val: value,
        duration: 2,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        },
        onUpdate: () => {
          setDisplayValue(Math.round(counter.val));
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [value]);

  return (
    <div className="stat-item" ref={containerRef}>
      <span className="stat-value">
        {displayValue}
        <span className="stat-suffix">{suffix}</span>
      </span>
      <div className="stat-label">{label}</div>
    </div>
  );
}
