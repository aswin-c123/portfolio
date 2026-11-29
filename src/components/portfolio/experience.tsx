'use client';

import { useEffect, useRef } from 'react';
import { gsap } from './gsap';
import { EXPERIENCE, EDUCATION } from './data';

export function Experience() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.exp-head',
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 0.9,
          ease: 'power4.out',
          scrollTrigger: { trigger: root, start: 'top 72%' },
        }
      );
      // Timeline line draws downward with scroll
      gsap.fromTo(
        '.exp-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: 'top',
          ease: 'none',
          scrollTrigger: {
            trigger: '.exp-timeline',
            start: 'top 70%',
            end: 'bottom 55%',
            scrub: 0.5,
          },
        }
      );
      gsap.fromTo(
        '.exp-item',
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.exp-timeline', start: 'top 75%', once: true },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} id="experience" className="relative px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-16 flex items-end justify-between">
          <div className="overflow-hidden">
            <h2 className="exp-head font-display text-5xl font-bold tracking-tighter text-[#f2f2ee] md:text-7xl">
              The <span className="font-serif-accent italic text-[#d9ff3f]">journey</span>
            </h2>
          </div>
          <span className="hidden font-mono text-xs uppercase tracking-widest text-[#8f8f8a] md:block">
            04 — Experience
          </span>
        </div>

        <div className="exp-timeline relative ml-2 space-y-14 border-l border-white/10 pl-8 md:ml-6 md:pl-14">
          <div className="exp-line absolute -left-px top-0 h-full w-px bg-[#d9ff3f]" aria-hidden />

          {EXPERIENCE.map((job) => (
            <div key={`${job.company}-${job.period}`} className="exp-item relative">
              <span
                className="absolute -left-[41px] top-2 h-3 w-3 rounded-full border-2 border-[#d9ff3f] bg-[#0a0a0b] md:-left-[65px]"
                aria-hidden
              />
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#f2f2ee] md:text-3xl">
                  {job.title}
                </h3>
                <span className="font-mono text-xs uppercase tracking-widest text-[#d9ff3f]">{job.period}</span>
              </div>
              <p className="mt-1 font-mono text-sm text-[#8f8f8a]">
                {job.company} · {job.location}
              </p>
              <ul className="mt-4 space-y-2.5">
                {job.points.map((pt) => (
                  <li key={pt.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed text-[#b5b5b0] md:text-base">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#d9ff3f]/70" aria-hidden />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Education */}
          <div className="exp-item relative">
            <span
              className="absolute -left-[41px] top-2 h-3 w-3 rounded-full border-2 border-white/40 bg-[#0a0a0b] md:-left-[65px]"
              aria-hidden
            />
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#f2f2ee] md:text-3xl">
                {EDUCATION.degree}
              </h3>
              <span className="font-mono text-xs uppercase tracking-widest text-[#d9ff3f]">{EDUCATION.period}</span>
            </div>
            <p className="mt-1 font-mono text-sm text-[#8f8f8a]">{EDUCATION.school}</p>
            <p className="mt-3 text-sm text-[#b5b5b0] md:text-base">{EDUCATION.detail}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
