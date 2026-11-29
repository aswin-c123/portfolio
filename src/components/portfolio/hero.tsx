'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { gsap } from './gsap';
import { PROFILE } from './data';
import { splitChars } from './anim';

interface HeroProps {
  active: boolean;
  onExplore: () => void;
  onContact: () => void;
}

export function Hero({ active, onExplore, onContact }: HeroProps) {
  const rootRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const name2Ref = useRef<HTMLSpanElement>(null);
  const roleRef = useRef<HTMLSpanElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const introPlayed = useRef(false);

  // Rotating role text
  useEffect(() => {
    const el = roleRef.current;
    if (!el) return;
    let idx = 0;
    const swap = () => {
      idx = (idx + 1) % PROFILE.roles.length;
      const next = PROFILE.roles[idx];
      gsap.to(el, {
        yPercent: -110,
        opacity: 0,
        duration: 0.35,
        ease: 'power3.in',
        onComplete: () => {
          el.textContent = next;
          gsap.fromTo(
            el,
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }
          );
        },
      });
    };
    const iv = setInterval(swap, 2600);
    return () => clearInterval(iv);
  }, []);

  // Intro animation, runs once the preloader finishes
  useEffect(() => {
    if (!active || introPlayed.current) return;
    introPlayed.current = true;
    const root = rootRef.current;
    if (!root) return;

    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    const chars1 = nameRef.current ? splitChars(nameRef.current) : [];
    const chars2 = name2Ref.current ? splitChars(name2Ref.current) : [];

    gsap.set([chars1, chars2], { yPercent: 115 });
    gsap.set('.hero-fade', { opacity: 0, y: 26 });
    gsap.set(photoRef.current, { opacity: 0, scale: 0.92, y: 40 });

    tl.to(chars1, { yPercent: 0, duration: 1.05, stagger: 0.045 }, 0.05)
      .to(chars2, { yPercent: 0, duration: 1.05, stagger: 0.05 }, 0.35)
      .to(photoRef.current, { opacity: 1, scale: 1, y: 0, duration: 1.1, ease: 'power3.out' }, 0.55)
      .to('.hero-fade', { opacity: 1, y: 0, duration: 0.8, stagger: 0.09 }, 0.75);

    return () => {
      tl.kill();
    };
  }, [active]);

  // Scroll parallax on the portrait
  useEffect(() => {
    const photo = photoRef.current;
    if (!photo) return;
    const tween = gsap.to(photo.querySelector('img'), {
      yPercent: 12,
      scale: 1.08,
      ease: 'none',
      scrollTrigger: {
        trigger: rootRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
    const tween2 = gsap.to('.hero-giant', {
      yPercent: -14,
      opacity: 0.25,
      ease: 'none',
      scrollTrigger: {
        trigger: rootRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      tween2.scrollTrigger?.kill();
      tween2.kill();
    };
  }, []);

  return (
    <section ref={rootRef} id="hero" className="relative flex min-h-svh flex-col justify-center overflow-hidden px-6 pt-24 md:px-12">
      {/* backdrop dot grid */}
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="hero-fade mb-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-widest text-[#8f8f8a]">
          <span className="inline-flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d9ff3f] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#d9ff3f]" />
            </span>
            Open to work — Onsite & Remote
          </span>
          <span>{PROFILE.location}</span>
        </div>

        <div className="grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h1 className="hero-giant font-display font-bold leading-[0.88] tracking-tighter">
              <span className="block overflow-hidden">
                <span ref={nameRef} className="block text-[19vw] text-[#f2f2ee] md:text-[11.5rem] lg:text-[13.5rem]">
                  ASWIN
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span ref={name2Ref} className="text-outline block text-[19vw] md:text-[11.5rem] lg:text-[13.5rem]">
                  C<span className="text-[#d9ff3f]" style={{ WebkitTextStroke: '0px' }}>.</span>
                </span>
              </span>
            </h1>

            <div className="hero-fade mt-8 flex flex-wrap items-center gap-3 font-mono text-sm text-[#8f8f8a]">
              <span className="text-[#f2f2ee]">&lt;</span>
              <span className="relative inline-block h-6 overflow-hidden">
                <span ref={roleRef} className="inline-block text-[#d9ff3f]">
                  Software Engineer
                </span>
              </span>
              <span className="text-[#f2f2ee]">/&gt;</span>
            </div>
          </div>

          {/* Portrait */}
          <div ref={photoRef} className="group relative mx-auto w-full max-w-sm lg:ml-auto">
            <div className="absolute -inset-3 rounded-2xl border border-white/10 transition-colors duration-500 group-hover:border-[#d9ff3f]/40" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#121214]">
              <Image
                src="/aswin-portrait.jpg"
                alt="Portrait of Aswin C"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 380px"
                className="object-cover grayscale-[35%] transition-all duration-700 group-hover:grayscale-0"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent p-4 font-mono text-[11px] uppercase tracking-widest text-white/80">
                <span>ASWIN C</span>
                <span className="text-[#d9ff3f]">EST. 2003</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-fade mt-12 flex flex-wrap items-center gap-4">
          <button
            onClick={onExplore}
            className="group inline-flex items-center gap-3 rounded-full bg-[#d9ff3f] px-7 py-3.5 font-display text-sm font-semibold uppercase tracking-wide text-[#0a0a0b] transition-transform duration-300 hover:scale-[1.03] active:scale-95"
          >
            View my work
            <span className="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
          </button>
          <button
            onClick={onContact}
            className="link-sweep font-display text-sm font-semibold uppercase tracking-wide text-[#f2f2ee]"
          >
            Get in touch
          </button>
          <span className="ml-auto hidden font-mono text-xs uppercase tracking-widest text-[#8f8f8a] md:block">
            Scroll to explore
          </span>
        </div>
      </div>
    </section>
  );
}
