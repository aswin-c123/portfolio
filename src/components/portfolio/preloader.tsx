'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from './gsap';

export function Preloader({ onDone }: { onDone: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const counter = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setFinished(true);
        onDone();
      },
    });

    tl.to(counter, {
      v: 100,
      duration: 1.6,
      ease: 'power2.inOut',
      onUpdate: () => {
        if (counterRef.current) {
          counterRef.current.textContent = String(Math.round(counter.v)).padStart(3, '0');
        }
      },
    })
      .to(barRef.current, { scaleX: 1, duration: 1.6, ease: 'power2.inOut' }, 0)
      .to('.preloader-word', {
        yPercent: -120,
        duration: 0.7,
        ease: 'power3.in',
        stagger: 0.06,
      }, '+=0.15')
      .to('.preloader-meta', { opacity: 0, duration: 0.3 }, '<')
      .to(root, {
        yPercent: -100,
        duration: 0.9,
        ease: 'power4.inOut',
      }, '-=0.2')
      .set(root, { display: 'none' });

    return () => {
      tl.kill();
    };
  }, [onDone]);

  if (finished) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#0a0a0b] px-6 py-8 md:px-12"
      aria-hidden
    >
      <div className="preloader-meta flex items-center justify-between font-mono text-xs uppercase tracking-widest text-[#8f8f8a]">
        <span>Aswin C — Portfolio</span>
        <span>Kochi, Kerala</span>
      </div>

      <div className="overflow-hidden text-center">
        <h1 className="preloader-word font-display text-[16vw] font-bold leading-none tracking-tight text-[#f2f2ee] md:text-[10vw]">
          ASWIN C
        </h1>
      </div>

      <div className="preloader-meta">
        <div className="mb-3 flex items-end justify-between">
          <span className="font-mono text-xs uppercase tracking-widest text-[#8f8f8a]">
            Loading experience
          </span>
          <span className="font-display text-5xl font-bold text-[#d9ff3f] md:text-7xl">
            <span ref={counterRef}>000</span>
            <span className="text-2xl md:text-4xl">%</span>
          </span>
        </div>
        <div className="h-px w-full bg-white/10">
          <div ref={barRef} className="h-full w-full origin-left scale-x-0 bg-[#d9ff3f]" />
        </div>
      </div>
    </div>
  );
}
