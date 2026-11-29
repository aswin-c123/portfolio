'use client';

import { useEffect, useRef } from 'react';
import { gsap } from './gsap';
import { Github, Linkedin, Mail, Phone, Lock } from 'lucide-react';
import { PROFILE } from './data';

interface ContactProps {
  onOpenAdmin: () => void;
}

export function Contact({ onOpenAdmin }: ContactProps) {
  const rootRef = useRef<HTMLElement>(null);
  const bigTextRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      const chars = gsap.utils.toArray<HTMLElement>('.contact-char');
      gsap.fromTo(
        chars,
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 0.9,
          stagger: 0.03,
          ease: 'power4.out',
          scrollTrigger: { trigger: root, start: 'top 70%' },
        }
      );
      gsap.fromTo(
        '.contact-fade',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: root, start: 'top 60%', once: true },
        }
      );
    }, root);

    // Magnetic hover on the big email CTA
    const el = bigTextRef.current;
    let removeMagnet: (() => void) | undefined;
    if (el) {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3' });
      const onMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        xTo((e.clientX - (rect.left + rect.width / 2)) * 0.15);
        yTo((e.clientY - (rect.top + rect.height / 2)) * 0.25);
      };
      const onLeave = () => {
        xTo(0);
        yTo(0);
      };
      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);
      removeMagnet = () => {
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
      };
    }

    return () => {
      ctx.revert();
      removeMagnet?.();
    };
  }, []);

  const bigText = 'LET\u2019S TALK';

  return (
    <section ref={rootRef} id="contact" className="relative overflow-hidden px-6 pb-10 pt-28 md:px-12 md:pt-40">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden />

      <div className="relative mx-auto w-full max-w-7xl">
        <p className="contact-fade mb-8 font-mono text-xs uppercase tracking-widest text-[#8f8f8a]">
          05 — Contact · Have an idea? Let&rsquo;s build it.
        </p>

        <a
          ref={bigTextRef}
          href={`mailto:${PROFILE.email}`}
          className="block w-fit"
          aria-label={`Email ${PROFILE.name}`}
        >
          <span className="block overflow-hidden">
            <span className="font-display block text-[15vw] font-bold leading-none tracking-tighter text-[#f2f2ee] md:text-[10rem]">
              {bigText.split('').map((ch, i) => (
                <span key={i} className="contact-char inline-block overflow-hidden">
                  <span className="inline-block transition-colors duration-300 hover:text-[#d9ff3f]">
                    {ch === ' ' ? '\u00A0' : ch}
                  </span>
                </span>
              ))}
            </span>
          </span>
        </a>

        <div className="contact-fade mt-10 grid gap-4 border-t border-white/10 pt-10 md:grid-cols-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-[#111113] p-5 transition-colors duration-300 hover:border-[#d9ff3f]/40"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#d9ff3f]/10 text-[#d9ff3f]">
              <Mail className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-mono text-[10px] uppercase tracking-widest text-[#8f8f8a]">Email</span>
              <span className="block text-sm text-[#f2f2ee]">{PROFILE.email}</span>
            </span>
          </a>
          <a
            href={`tel:${PROFILE.phone.replace(/\s/g, '')}`}
            className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-[#111113] p-5 transition-colors duration-300 hover:border-[#d9ff3f]/40"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#d9ff3f]/10 text-[#d9ff3f]">
              <Phone className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-mono text-[10px] uppercase tracking-widest text-[#8f8f8a]">Phone</span>
              <span className="block text-sm text-[#f2f2ee]">{PROFILE.phone}</span>
            </span>
          </a>
          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#111113] p-5">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#d9ff3f]/10 text-[#d9ff3f]">
              <Github className="h-5 w-5" />
            </span>
            <span className="flex gap-5">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-sweep text-sm text-[#f2f2ee]"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link-sweep inline-flex items-center gap-1.5 text-sm text-[#f2f2ee]"
              >
                <Linkedin className="h-3.5 w-3.5" /> LinkedIn
              </a>
            </span>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-8">
          <p className="font-mono text-xs text-[#8f8f8a]">
            © {new Date().getFullYear()} Aswin C — Built with Next.js, GSAP & too much chai.
          </p>
          <button
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8f8f8a] transition-colors duration-300 hover:text-[#d9ff3f]"
            aria-label="Open admin panel"
          >
            <Lock className="h-3 w-3" /> Admin
          </button>
        </footer>
      </div>
    </section>
  );
}
