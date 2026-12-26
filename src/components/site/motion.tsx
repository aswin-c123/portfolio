'use client';

// All of the page's motion. The markup is server-rendered and complete without this;
// nothing here runs under prefers-reduced-motion, and every tween is reverted on unmount.
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

// split a heading into words of characters, keeping words whole for wrapping
function split(el: HTMLElement | null): HTMLElement[] {
  if (!el) return [];
  if (el.dataset.split) return [...el.querySelectorAll<HTMLElement>('.char')];
  const text = el.textContent ?? '';
  el.setAttribute('aria-label', text);
  el.dataset.split = '1';
  el.textContent = '';
  const chars: HTMLElement[] = [];
  text.split(/(\s+)/).forEach((word) => {
    if (!word) return;
    if (/^\s+$/.test(word)) { el.append(' '); return; }
    const w = document.createElement('span');
    w.style.display = 'inline-block';
    w.style.whiteSpace = 'nowrap';
    w.setAttribute('aria-hidden', 'true');
    [...word].forEach((ch) => {
      const s = document.createElement('span');
      s.className = 'char';
      s.textContent = ch;
      w.append(s);
      chars.push(s);
    });
    el.append(w);
  });
  return chars;
}

export function Motion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    const css = (n: string) => getComputedStyle(root).getPropertyValue(n).trim();
    const cleanups: (() => void)[] = [];

    // smooth scroll
    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]');
      const id = a?.getAttribute('href');
      if (id && id.length > 1 && document.querySelector(id)) { e.preventDefault(); lenis.scrollTo(id); }
    };
    document.addEventListener('click', onAnchor);
    cleanups.push(() => { document.removeEventListener('click', onAnchor); gsap.ticker.remove(raf); lenis.destroy(); });

    const ctx = gsap.context(() => {
      /* 1 · hero: the frame draws, the name rises letter by letter */
      const heroChars = split(document.querySelector<HTMLElement>('.hero h1'));
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .from('.hero__guides i', { scale: 0, duration: 1.1, stagger: 0.06, transformOrigin: 'center' }, 0)
        .from('.crop', { opacity: 0, scale: 1.6, duration: 0.7, stagger: 0.05 }, 0.2)
        .from('.handle', { scale: 0, duration: 0.5, stagger: 0.05 }, 0.5)
        .from(heroChars, { yPercent: 110, opacity: 0, duration: 1, stagger: 0.05 }, 0.35)
        .from('.hero__hello', { y: 16, opacity: 0, rotate: -8, duration: 0.7 }, 0.9)
        .from('.hero__foot > *', { y: 16, opacity: 0, duration: 0.7, stagger: 0.08 }, 0.95);
      gsap.to('.hero h1', { scale: 1.12, yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

      /* 2 · the burst */
      const burst = document.getElementById('burst');
      const canvas = burst?.querySelector('canvas');
      const c2d = canvas?.getContext('2d');
      const state = { p: 0 };
      if (burst && canvas && c2d) {
        burst.classList.add('burst--live');
        const white = css('--color-paper');
        const field = css('--color-field');
        let W = 0, H = 0;
        let seed = 11;
        const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
        const parts = Array.from({ length: 420 }, () => {
          const t = rand();
          return { sx: 0.45 + t * 0.42, sy: 0.5 + (rand() - 0.5) * (0.04 + t * 0.2), s: 6 + rand() * 10, d: rand() * 0.35 };
        });
        const ease = (x: number) => 1 - Math.pow(1 - x, 3);
        const draw = (p: number) => {
          if (!W) return;
          c2d.fillStyle = field;
          c2d.fillRect(0, 0, W, H);
          c2d.fillStyle = white;
          const cx = W / 2, cy = H / 2;
          if (p < 0.62) {
            const q = p / 0.62;
            for (const pt of parts) {
              const k = ease(Math.min(1, Math.max(0, (q - pt.d) / (1 - pt.d))));
              const x = pt.sx * W + (cx - pt.sx * W) * k;
              const y = pt.sy * H + (cy - pt.sy * H) * k;
              const s = pt.s * (1 - k * 0.4);
              c2d.fillRect(x - s / 2, y - s / 2, s, s);
            }
            const core = Math.max(0, (q - 0.75) / 0.25);
            if (core > 0) { const s = 64 * core; c2d.fillRect(cx - s / 2, cy - s / 2, s, s); }
          } else {
            const q = ease((p - 0.62) / 0.38);
            const s = 64 + (Math.hypot(W, H) * 1.05 - 64) * q;
            c2d.fillRect(cx - s / 2, cy - s / 2, s, s);
          }
        };
        const resize = () => {
          const dpr = Math.min(window.devicePixelRatio, 2);
          W = canvas.clientWidth; H = canvas.clientHeight;
          canvas.width = W * dpr; canvas.height = H * dpr;
          c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
          draw(state.p);
        };
        window.addEventListener('resize', resize);
        cleanups.push(() => { window.removeEventListener('resize', resize); burst.classList.remove('burst--live'); });
        requestAnimationFrame(resize);
        gsap.to(state, { p: 1, ease: 'none', onUpdate: () => draw(state.p), scrollTrigger: { trigger: burst, start: 'top top', end: 'bottom bottom', scrub: true } });
      }

      /* nav: a solid pill over white sections */
      const nav = document.getElementById('nav');
      const fields = [...document.querySelectorAll<HTMLElement>('.field')];
      const onLight = () => {
        const y = 40;
        const over = fields.some((f) => { const r = f.getBoundingClientRect(); return r.top <= y && r.bottom >= y; });
        const b = burst?.getBoundingClientRect();
        const whiteBurst = !!b && b.top <= y && b.bottom >= y && state.p > 0.8;
        nav?.classList.toggle('is-light', !over || whiteBurst);
      };
      ScrollTrigger.create({ start: 0, end: 'max', onUpdate: onLight });
      onLight();

      /* 3 · cases */
      document.querySelectorAll<HTMLElement>('.case').forEach((c, i) => {
        const card = c.querySelector('.card');
        const rest = i % 2 ? 3 : -4;
        gsap.fromTo(card, { rotate: rest * 4, y: 120, opacity: 0 }, { rotate: rest, y: 0, opacity: 1, ease: 'expo.out', duration: 1.3, scrollTrigger: { trigger: c, start: 'top 70%', once: true } });
        gsap.to(c.querySelector('.orbit'), { rotate: i % 2 ? -120 : 120, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } });
        gsap.from(c.querySelectorAll('.tags li'), { y: 20, opacity: 0, stagger: 0.06, duration: 0.6, ease: 'expo.out', scrollTrigger: { trigger: c, start: 'top 75%', once: true } });
        const title = c.querySelector('.case__title');
        gsap.from(split(c.querySelector<HTMLElement>('h3')), { yPercent: 100, opacity: 0, stagger: 0.035, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: title, start: 'top 92%', once: true } });
        gsap.from(c.querySelector('.round'), { scale: 0, rotate: -90, duration: 0.9, ease: 'back.out(1.6)', scrollTrigger: { trigger: title, start: 'top 92%', once: true } });
        const svg = c.querySelector('svg');
        if (svg) {
          const edges = [...svg.querySelectorAll<SVGPathElement>('.edge')];
          edges.forEach((e) => { const L = e.getTotalLength(); gsap.set(e, { strokeDasharray: L, strokeDashoffset: L }); });
          gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 75%', once: true } })
            .from(svg.querySelectorAll('.node'), { opacity: 0, scale: 0.6, transformOrigin: 'center', stagger: 0.05, duration: 0.5, ease: 'expo.out' }, 0.5)
            .to(edges, { strokeDashoffset: 0, stagger: 0.04, duration: 0.6, ease: 'power2.inOut' }, 0.7);
        }
      });

      // figures count up once
      document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
        const to = Number(el.dataset.count);
        if (!to) return;
        const suffix = el.dataset.suffix ?? '';
        const st = { v: 0 };
        ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => gsap.to(st, { v: to, duration: 1.6, ease: 'expo.out', onUpdate: () => { el.textContent = Math.round(st.v).toLocaleString('en-IN') + suffix; } }) });
      });

      /* 4 · more work deals in like a hand */
      gsap.from('.tile', { y: 160, rotate: (i: number) => [-18, 12, -10, 16][i] ?? 0, opacity: 0, stagger: 0.1, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.fan', start: 'top 80%', once: true } });
      gsap.from('.sticker', { scale: 0, rotate: -40, stagger: 0.1, duration: 0.6, delay: 0.5, ease: 'back.out(2)', scrollTrigger: { trigger: '.fan', start: 'top 80%', once: true } });

      /* 5 · every project: rows slide in */
      gsap.from('.row', { y: 24, opacity: 0, stagger: 0.04, duration: 0.6, ease: 'expo.out', scrollTrigger: { trigger: '.rows', start: 'top 85%', once: true } });

      /* 6 · about */
      gsap.from(split(document.querySelector<HTMLElement>('#about h2')), { yPercent: 100, opacity: 0, stagger: 0.025, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: '#about', start: 'top 60%', once: true } });
      gsap.from('.polaroid', { rotate: 18, y: 120, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '#about', start: 'top 60%', once: true } });

      /* 7 · record */
      gsap.from('.job', { x: 80, opacity: 0, stagger: 0.12, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: '.jobs', start: 'top 80%', once: true } });

      /* 8 · contact */
      gsap.from('.contact h2, .contact__email, .contact__row', { y: 40, opacity: 0, stagger: 0.1, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: '.contact', start: 'top 70%', once: true } });
    });

    // layout settles after fonts load
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => { ctx.revert(); cleanups.forEach((f) => f()); };
  }, []);

  return null;
}
