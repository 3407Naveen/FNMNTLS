'use client';

import { useRef, useEffect, useState } from 'react';

type WingZone = 'tl' | 'tr' | 'bl' | 'br' | null;

const ZONE_TARGETS: Record<Exclude<WingZone, null>, { rx: number; ry: number; tx: number; ty: number }> = {
  tl: { rx: 6, ry: -7, tx: -6, ty: -5 },
  tr: { rx: 6, ry: 7, tx: 6, ty: -5 },
  bl: { rx: -6, ry: -7, tx: -6, ty: 5 },
  br: { rx: -6, ry: 7, tx: 6, ty: 5 },
};

export default function ButterflyHero3D() {
  const imgRef = useRef<HTMLImageElement>(null);
  const zoneRef = useRef<WingZone>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    let curRx = 0;
    let curRy = 0;
    let curTx = 0;
    let curTy = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const t = (now - startTime) * 0.001;
      const zone = zoneRef.current;
      const target = zone ? ZONE_TARGETS[zone] : { rx: 0, ry: 0, tx: 0, ty: 0 };

      const idleY = Math.sin(t * 1.0) * 5;
      curRx += (target.rx - curRx) * 0.08;
      curRy += (target.ry - curRy) * 0.08;
      curTx += (target.tx - curTx) * 0.08;
      curTy += (target.ty + idleY - curTy) * 0.08;

      if (imgRef.current) {
        imgRef.current.style.transform = `perspective(1200px) translate3d(${curTx.toFixed(2)}px, ${curTy.toFixed(2)}px, 0) rotateX(${curRx.toFixed(2)}deg) rotateY(${curRy.toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  return (
    <div
      onMouseLeave={() => {
        zoneRef.current = null;
      }}
      style={{
        width: '100%',
        maxWidth: '920px',
        height: 'clamp(340px, 54vh, 540px)',
        position: 'relative',
        margin: '32px auto 0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2,
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <img
          ref={imgRef}
          src="/butterfly-logo.png"
          alt="FNMNTLS Butterfly"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            display: 'block',
            background: 'transparent',
            pointerEvents: 'none',
            willChange: 'transform',
          }}
        />
      </div>

      {/* Four independent interactive wing zones */}
      <div
        onMouseEnter={() => {
          zoneRef.current = 'tl';
        }}
        style={{ position: 'absolute', top: 0, left: 0, width: '50%', height: '50%', zIndex: 3 }}
      />
      <div
        onMouseEnter={() => {
          zoneRef.current = 'tr';
        }}
        style={{ position: 'absolute', top: 0, right: 0, width: '50%', height: '50%', zIndex: 3 }}
      />
      <div
        onMouseEnter={() => {
          zoneRef.current = 'bl';
        }}
        style={{ position: 'absolute', bottom: 0, left: 0, width: '50%', height: '50%', zIndex: 3 }}
      />
      <div
        onMouseEnter={() => {
          zoneRef.current = 'br';
        }}
        style={{ position: 'absolute', bottom: 0, right: 0, width: '50%', height: '50%', zIndex: 3 }}
      />
    </div>
  );
}
