'use client';

import { useEffect, useRef } from 'react';
import { gsap } from './gsap';
import { PROFILE, EDUCATION } from './data';
import { splitWords } from './anim';

export function About() {
  const rootRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      // Word-by-word reveal driven by scroll (CRED-style reading effect)
      const textEl = textRef.current;
      if (textEl) {
        const words = splitWords(textEl);
        gsap.set(words, { opacity: 0.14 });
        gsap.to(words, {
          opacity: 1,
          stagger: 0.06,
          ease: 'none',
          scrollTrigger: {
            trigger: textEl,
            start: 'top 78%',
            end: 'top 25%',
            scrub: 0.6,
          },
        });
      }

      // Section header reveal
      gsap.fromTo(
        '.about-head',
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 0.9,
          ease: 'power4.out',
          scrollTrigger: { trigger: root, start: 'top 70%' },
        }
      );

      // Counters
      const statsEl = statsRef.current;
      if (statsEl) {
        statsEl.querySelectorAll<HTMLElement>('[data-count]').forEach((node) => {
          const target = Number(node.dataset.count || 0);
          const obj = { v: 0 };
          gsap.to(obj, {
            v: target,
            duration: 1.6,
            ease: 'power2.out',
            scrollTrigger: { trigger: statsEl, start: 'top 85%', once: true },
            onUpdate: () => {
              node.textContent = String(Math.round(obj.v));
            },
          });
        });
        gsap.fromTo(
          statsEl.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: { trigger: statsEl, start: 'top 85%', once: true },
          }
        );
      }
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} id="about" className="relative px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-14 flex items-end justify-between">
          <div className="overflow-hidden">
            <h2 className="about-head font-display text-5xl font-bold tracking-tighter text-[#f2f2ee] md:text-7xl">
              About <span className="font-serif-accent italic text-[#d9ff3f]">me</span>
            </h2>
          </div>
          <span className="hidden font-mono text-xs uppercase tracking-widest text-[#8f8f8a] md:block">
            01 — Introduction
          </span>
        </div>

        <p
          ref={textRef}
          className="max-w-4xl font-display text-2xl font-medium leading-snug text-[#f2f2ee] md:text-4xl md:leading-tight"
        >
          {PROFILE.resumeSummary}
        </p>

        {/* Stats */}
        <div ref={statsRef} className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-4">
          {PROFILE.stats.map((s) => (
            <div key={s.label} className="bg-[#0d0d0f] p-6 md:p-8">
              <div className="font-display text-4xl font-bold text-[#d9ff3f] md:text-6xl">
                <span data-count={s.value}>0</span>
                {s.suffix}
              </div>
              <p className="mt-2 font-mono text-xs uppercase tracking-widest text-[#8f8f8a]">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Info cards */}
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="shine-card rounded-2xl border border-white/10 bg-[#111113] p-6 transition-colors duration-300 hover:border-[#d9ff3f]/30">
            <p className="font-mono text-xs uppercase tracking-widest text-[#8f8f8a]">Education</p>
            <h3 className="mt-3 font-display text-lg font-semibold text-[#f2f2ee]">{EDUCATION.degree}</h3>
            <p className="mt-1 text-sm text-[#8f8f8a]">{EDUCATION.school}</p>
            <p className="mt-2 font-mono text-xs text-[#d9ff3f]">{EDUCATION.period}</p>
          </div>
          <div className="shine-card rounded-2xl border border-white/10 bg-[#111113] p-6 transition-colors duration-300 hover:border-[#d9ff3f]/30">
            <p className="font-mono text-xs uppercase tracking-widest text-[#8f8f8a]">Based in</p>
            <h3 className="mt-3 font-display text-lg font-semibold text-[#f2f2ee]">{PROFILE.location}</h3>
            <p className="mt-1 text-sm text-[#8f8f8a]">English (Fluent) · Malayalam (Native)</p>
            <p className="mt-2 font-mono text-xs text-[#d9ff3f]">Open to relocation</p>
          </div>
          <div className="shine-card rounded-2xl border border-white/10 bg-[#111113] p-6 transition-colors duration-300 hover:border-[#d9ff3f]/30">
            <p className="font-mono text-xs uppercase tracking-widest text-[#8f8f8a]">Beyond code</p>
            <h3 className="mt-3 font-display text-lg font-semibold text-[#f2f2ee]">3 years of leadership</h3>
            <p className="mt-1 text-sm text-[#8f8f8a]">
              Led volunteer teams for Sattva (college art fest) — planning, logistics, mentoring.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
