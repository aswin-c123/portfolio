'use client';

import { useEffect, useRef } from 'react';
import { gsap } from './gsap';
import { SKILL_ROWS, SKILL_GRID } from './data';

function MarqueeRow({ items, reverse = false, duration }: { items: string[]; reverse?: boolean; duration: string }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-white/10 py-5" aria-hidden={false}>
      <div
        className={`marquee-track ${reverse ? 'reverse' : ''}`}
        style={{ '--marquee-duration': duration } as React.CSSProperties}
      >
        {doubled.map((item, i) => (
          <span key={`${item}-${i}`} className="mx-4 inline-flex items-center gap-4 whitespace-nowrap">
            <span className="font-display text-3xl font-medium tracking-tight text-[#f2f2ee]/85 md:text-5xl">
              {item}
            </span>
            <span className="text-xl text-[#d9ff3f]">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skills-head',
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 0.9,
          ease: 'power4.out',
          scrollTrigger: { trigger: root, start: 'top 72%' },
        }
      );
      gsap.fromTo(
        '.skill-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.skill-grid', start: 'top 80%', once: true },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} id="skills" className="relative py-28 md:py-40">
      <div className="mb-16 flex items-end justify-between px-6 md:px-12">
        <div className="overflow-hidden">
          <h2 className="skills-head font-display text-5xl font-bold tracking-tighter text-[#f2f2ee] md:text-7xl">
            The <span className="font-serif-accent italic text-[#d9ff3f]">toolkit</span>
          </h2>
        </div>
        <span className="hidden font-mono text-xs uppercase tracking-widest text-[#8f8f8a] md:block">
          02 — Capabilities
        </span>
      </div>

      {/* Marquees */}
      <div className="space-y-px">
        {SKILL_ROWS.map((row, i) => (
          <div key={row.label}>
            <MarqueeRow
              items={row.items}
              reverse={i % 2 === 1}
              duration={`${26 + i * 7}s`}
            />
          </div>
        ))}
      </div>

      {/* Categorized grid */}
      <div className="skill-grid mx-auto mt-16 grid w-full max-w-7xl gap-4 px-6 md:grid-cols-2 md:px-12 lg:grid-cols-3">
        {SKILL_GRID.map((cat) => (
          <div
            key={cat.category}
            className="skill-card shine-card group rounded-2xl border border-white/10 bg-[#111113] p-6 transition-colors duration-300 hover:border-[#d9ff3f]/30"
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-[#f2f2ee]">{cat.category}</h3>
              <span className="font-mono text-xl text-[#d9ff3f]">{cat.symbol}</span>
            </div>
            <ul className="space-y-2">
              {cat.items.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-[#8f8f8a] transition-colors group-hover:text-[#b5b5b0]">
                  <span className="h-1 w-1 rounded-full bg-[#d9ff3f]/60" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
