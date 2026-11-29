'use client';

import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const dotX = { v: window.innerWidth / 2 };
    const dotY = { v: window.innerHeight / 2 };
    const ringX = { v: dotX.v };
    const ringY = { v: dotY.v };

    const onMove = (e: MouseEvent) => {
      dotX.v = e.clientX;
      dotY.v = e.clientY;
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, [data-cursor]')) {
        ring.classList.add('is-active');
      } else {
        ring.classList.remove('is-active');
      }
    };

    let raf = 0;
    const loop = () => {
      ringX.v += (dotX.v - ringX.v) * 0.14;
      ringY.v += (dotY.v - ringY.v) * 0.14;
      dot.style.transform = `translate(${dotX.v - 5}px, ${dotY.v - 5}px)`;
      ring.style.transform = `translate(${ringX.v - 20}px, ${ringY.v - 20}px)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring hidden md:block" aria-hidden />
      <div ref={dotRef} className="cursor-dot hidden md:block" aria-hidden />
    </>
  );
}
