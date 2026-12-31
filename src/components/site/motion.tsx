'use client';

// All of the page's motion. The markup is server-rendered and complete without this;
// nothing here runs under prefers-reduced-motion, and every tween and listener is
// removed on unmount.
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
    const fine = window.matchMedia('(pointer: fine)').matches;
    const cleanups: (() => void)[] = [];
    const on = (t: EventTarget, type: string, fn: (e: never) => void, opts?: AddEventListenerOptions) => {
      t.addEventListener(type, fn as EventListener, opts);
      cleanups.push(() => t.removeEventListener(type, fn as EventListener, opts));
    };
    // run a ticker callback only while a section is on screen
    const tickWhileVisible = (trigger: Element, tick: gsap.TickerCallback) => {
      let running = false;
      const run = (yes: boolean) => {
        if (yes === running) return;
        running = yes;
        if (yes) gsap.ticker.add(tick); else gsap.ticker.remove(tick);
      };
      run(true);
      ScrollTrigger.create({ trigger, start: 'top bottom', end: 'bottom top', onToggle: (s) => run(s.isActive) });
      cleanups.push(() => run(false));
    };

    // smooth scroll
    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    on(document, 'click', (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]');
      const id = a?.getAttribute('href');
      if (id && id.length > 1 && document.querySelector(id)) { e.preventDefault(); lenis.scrollTo(id); }
    });
    cleanups.push(() => { gsap.ticker.remove(raf); lenis.destroy(); });

    const mm = gsap.matchMedia();
    cleanups.push(() => mm.revert());

    const ctx = gsap.context(() => {
      /* 0 · preloader, then the hero */
      const intro = gsap.timeline();
      const loader = document.querySelector<HTMLElement>('.loader');
      if (loader) {
        lenis.stop();
        const count = loader.querySelector('.loader__count');
        const n = { v: 0 };
        intro
          .to(n, { v: 100, duration: 1.1, ease: 'power2.inOut', onUpdate: () => { if (count) count.textContent = String(Math.round(n.v)); } })
          .to('.loader__bar', { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }, 0)
          .to(loader, { yPercent: -100, duration: 0.9, ease: 'expo.inOut', onComplete: () => { loader.style.display = 'none'; lenis.start(); } });
      }

      /* 1 · hero: the frame draws, the name rises letter by letter */
      const heroChars = split(document.querySelector<HTMLElement>('.hero h1'));
      const heroTl = gsap.timeline({ defaults: { ease: 'expo.out' } })
        .from('.hero__guides i', { scale: 0, duration: 1.1, stagger: 0.06, transformOrigin: 'center' }, 0)
        .from('.crop', { opacity: 0, scale: 1.6, duration: 0.7, stagger: 0.05 }, 0.2)
        .from('.handle', { scale: 0, duration: 0.5, stagger: 0.05 }, 0.5)
        .from(heroChars, { yPercent: 110, opacity: 0, duration: 1, stagger: 0.05 }, 0.35)
        .from('.hero__hello', { y: 16, opacity: 0, rotate: -8, duration: 0.7 }, 0.9)
        .from('.hero__foot > *', { y: 16, opacity: 0, duration: 0.7, stagger: 0.08 }, 0.95)
        .from('.hero__grid', { opacity: 0, duration: 1.4, ease: 'power2.out' }, 0.2);
      intro.add(heroTl, loader ? '-=0.45' : 0);
      gsap.to('.hero h1', { scale: 1.12, yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

      const hero = document.querySelector<HTMLElement>('.hero');
      // the square grid: a slow wave, and squares that swell around the pointer
      const grid = document.querySelector<HTMLCanvasElement>('.hero__grid');
      const g = grid?.getContext('2d');
      if (hero && grid && g) {
        const ink = css('--color-on-field');
        const gap = 34;
        let GW = 0, GH = 0;
        const m = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
        const size = () => {
          const dpr = Math.min(window.devicePixelRatio, 2);
          GW = grid.clientWidth; GH = grid.clientHeight;
          grid.width = GW * dpr; grid.height = GH * dpr;
          g.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        size();
        on(window, 'resize', size);
        on(hero, 'pointermove', (e: PointerEvent) => {
          const r = grid.getBoundingClientRect();
          m.tx = e.clientX - r.left; m.ty = e.clientY - r.top;
          if (m.x < -999) { m.x = m.tx; m.y = m.ty; }
        });
        on(hero, 'pointerleave', () => { m.tx = m.ty = m.x = m.y = -9999; });
        tickWhileVisible(hero, (time) => {
          m.x += (m.tx - m.x) * 0.14; m.y += (m.ty - m.y) * 0.14;
          g.clearRect(0, 0, GW, GH);
          g.fillStyle = ink;
          for (let x = gap / 2; x < GW; x += gap) {
            for (let y = gap / 2; y < GH; y += gap) {
              const near = Math.max(0, 1 - Math.hypot(x - m.x, y - m.y) / 230);
              const wave = (Math.sin(x * 0.011 + y * 0.007 - time * 1.4) + 1) / 2;
              const s = 1.5 + wave * 2 + near * near * 12;
              g.globalAlpha = Math.min(1, 0.14 + wave * 0.14 + near * 0.7);
              g.fillRect(x - s / 2, y - s / 2, s, s);
            }
          }
          g.globalAlpha = 1;
        });

        // letters of the name lift as the pointer passes
        if (fine) {
          const lift = heroChars.map((c) => gsap.quickTo(c, 'y', { duration: 0.6, ease: 'power3.out' }));
          on(hero, 'pointermove', (e: PointerEvent) => {
            heroChars.forEach((c, i) => {
              const r = c.getBoundingClientRect();
              const cy = r.top + r.height / 2 - Number(gsap.getProperty(c, 'y'));
              const k = Math.max(0, 1 - Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - cy) / 280);
              lift[i](-k * k * 70);
            });
          });
          on(hero, 'pointerleave', () => lift.forEach((f) => f(0)));
        }
      }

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
        on(window, 'resize', resize);
        cleanups.push(() => burst.classList.remove('burst--live'));
        requestAnimationFrame(resize);
        gsap.to(state, { p: 1, ease: 'none', onUpdate: () => draw(state.p), scrollTrigger: { trigger: burst, start: 'top top', end: 'bottom bottom', scrub: true } });
      }

      /* nav: a solid pill over white sections; link text scrambles on hover */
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
      const glyphs = 'abcdefghijklmnopqrstuvwxyz';
      document.querySelectorAll<HTMLElement>('.nav__links a').forEach((a) => {
        const node = [...a.childNodes].find((n) => n.nodeType === 3 && n.textContent?.trim());
        if (!node) return;
        const final = node.textContent ?? '';
        a.setAttribute('aria-label', final);
        let tw: gsap.core.Tween | undefined;
        on(a, 'pointerenter', () => {
          const o = { p: 0 };
          tw?.kill();
          tw = gsap.to(o, {
            p: 1, duration: 0.45, ease: 'none',
            onUpdate: () => {
              const k = Math.floor(o.p * final.length);
              node.textContent = final.slice(0, k) + [...final.slice(k)].map(() => glyphs[Math.floor(Math.random() * 26)]).join('');
            },
            onComplete: () => { node.textContent = final; },
          });
        });
      });

      /* scroll progress */
      gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

      /* 3 · cases */
      gsap.from(split(document.querySelector<HTMLElement>('#work h2')), { yPercent: 100, opacity: 0, stagger: 0.02, duration: 0.8, ease: 'expo.out', scrollTrigger: { trigger: '#work', start: 'top 80%', once: true } });
      document.querySelectorAll<HTMLElement>('.case').forEach((c, i) => {
        const card = c.querySelector<HTMLElement>('.card');
        const rest = i % 2 ? 3 : -4;
        gsap.fromTo(card, { rotate: rest * 4, y: 120, opacity: 0 }, { rotate: rest, y: 0, opacity: 1, ease: 'expo.out', duration: 1.3, scrollTrigger: { trigger: c, start: 'top 70%', once: true } });
        gsap.to(c.querySelector('.orbit'), { rotate: i % 2 ? -120 : 120, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } });
        gsap.from(c.querySelectorAll('.tags li'), { y: 20, opacity: 0, stagger: 0.06, duration: 0.6, ease: 'expo.out', scrollTrigger: { trigger: c, start: 'top 75%', once: true } });
        const title = c.querySelector('.case__title');
        gsap.from(split(c.querySelector<HTMLElement>('h3')), { yPercent: 100, opacity: 0, stagger: 0.035, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: title, start: 'top 92%', once: true } });
        gsap.fromTo(c.querySelectorAll('.round'), { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, stagger: 0.08, duration: 0.9, ease: 'back.out(1.6)', scrollTrigger: { trigger: title, start: 'top 92%', once: true } });

        // the card tilts toward the pointer
        const visual = c.querySelector<HTMLElement>('.case__visual');
        if (fine && card && visual) {
          gsap.set(card, { transformPerspective: 1000 });
          const rx = gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3.out' });
          const ry = gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3.out' });
          on(visual, 'pointermove', (e: PointerEvent) => {
            const r = visual.getBoundingClientRect();
            ry(((e.clientX - r.left) / r.width - 0.5) * 18);
            rx(-((e.clientY - r.top) / r.height - 0.5) * 18);
          });
          on(visual, 'pointerleave', () => { rx(0); ry(0); });
        }

        // the diagram draws, then packets run along its edges while it is on screen
        const svg = c.querySelector('svg');
        if (svg) {
          const edges = [...svg.querySelectorAll<SVGPathElement>('.edge')];
          edges.forEach((e) => { const L = e.getTotalLength(); gsap.set(e, { strokeDasharray: L, strokeDashoffset: L }); });
          gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 75%', once: true } })
            .from(svg.querySelectorAll('.node'), { opacity: 0, scale: 0.6, transformOrigin: 'center', stagger: 0.05, duration: 0.5, ease: 'expo.out' }, 0.5)
            .to(edges, { strokeDashoffset: 0, stagger: 0.04, duration: 0.6, ease: 'power2.inOut' }, 0.7);
          const NS = 'http://www.w3.org/2000/svg';
          const runs = edges.map((e, j) => {
            const dot = document.createElementNS(NS, 'circle');
            dot.setAttribute('r', '4');
            dot.setAttribute('class', 'packet');
            dot.setAttribute('opacity', '0');
            svg.appendChild(dot);
            cleanups.push(() => dot.remove());
            const L = e.getTotalLength();
            const o = { t: 0 };
            return gsap.to(o, {
              t: 1, duration: 1.2 + (j % 3) * 0.3, ease: 'power1.inOut', repeat: -1, repeatDelay: 0.6 + (j % 4) * 0.5, delay: 1.8 + j * 0.18, paused: true,
              onUpdate: () => {
                const p = e.getPointAtLength(o.t * L);
                dot.setAttribute('cx', String(p.x));
                dot.setAttribute('cy', String(p.y));
                dot.setAttribute('opacity', String(Math.sin(o.t * Math.PI)));
              },
            });
          });
          ScrollTrigger.create({ trigger: card, start: 'top 80%', end: 'bottom top', onToggle: (s) => runs.forEach((r) => (s.isActive ? r.play() : r.pause())) });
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

      /* scrolling bands: drift on their own, run faster and turn with the scroll */
      document.querySelectorAll<HTMLElement>('.marquee').forEach((band, i) => {
        const track = band.querySelector<HTMLElement>('.marquee__track');
        const set = track?.firstElementChild as HTMLElement | null;
        if (!track || !set) return;
        const base = i % 2 ? 1 : -1;
        let x = 0, speed = 1, turn = 1;
        ScrollTrigger.create({
          trigger: band, start: 'top bottom', end: 'bottom top',
          onUpdate: (s) => { turn = s.direction; speed = 1 + Math.min(8, Math.abs(s.getVelocity()) / 300); },
        });
        tickWhileVisible(band, (_t, dt) => {
          const w = set.offsetWidth;
          x = gsap.utils.wrap(-w, 0, x + base * turn * speed * dt * 0.08);
          speed += (1 - speed) * 0.04;
          gsap.set(track, { x });
        });
      });

      /* 4 · more work: pinned, the stacked cards spread into a hand as you scroll */
      mm.add('(min-width: 61rem)', () => {
        const fan = document.querySelector<HTMLElement>('.fan');
        const tiles = gsap.utils.toArray<HTMLElement>('.tile');
        if (!fan || !tiles.length) return;
        const fr = fan.getBoundingClientRect();
        const mid = fr.left + fr.width / 2;
        gsap.timeline({ scrollTrigger: { trigger: '.more', start: 'center center', end: '+=110%', pin: true, scrub: 0.6 } })
          .from(tiles, {
            x: (_i: number, el: HTMLElement) => { const r = el.getBoundingClientRect(); return mid - (r.left + r.width / 2); },
            y: (i: number) => 40 - i * 12,
            rotate: (i: number) => [-12, -4, 4, 12][i] ?? 0,
            scale: 0.82, ease: 'power2.out', duration: 1,
          })
          .from('.tile figcaption', { opacity: 0, y: 20, stagger: 0.05, duration: 0.3 }, 0.7)
          .from('.sticker', { scale: 0, rotate: -40, stagger: 0.05, ease: 'back.out(2)', duration: 0.3 }, 0.75);
      });
      mm.add('(max-width: 60.99rem)', () => {
        gsap.from('.tile', { y: 160, rotate: (i: number) => [-18, 12, -10, 16][i] ?? 0, opacity: 0, stagger: 0.1, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.fan', start: 'top 80%', once: true } });
        gsap.from('.sticker', { scale: 0, rotate: -40, stagger: 0.1, duration: 0.6, delay: 0.5, ease: 'back.out(2)', scrollTrigger: { trigger: '.fan', start: 'top 80%', once: true } });
      });

      /* 5 · every project: rows slide in; a screenshot follows the pointer where there is one */
      gsap.from('.row', { y: 24, opacity: 0, stagger: 0.04, duration: 0.6, ease: 'expo.out', scrollTrigger: { trigger: '.rows', start: 'top 85%', once: true } });
      const peek = document.querySelector<HTMLElement>('.peek');
      const peekImg = peek?.querySelector('img');
      if (fine && peek && peekImg) {
        const px = gsap.quickTo(peek, 'x', { duration: 0.5, ease: 'power3.out' });
        const py = gsap.quickTo(peek, 'y', { duration: 0.5, ease: 'power3.out' });
        const pr = gsap.quickTo(peek, 'rotation', { duration: 0.6, ease: 'power3.out' });
        let lastX = 0;
        on(window, 'pointermove', (e: PointerEvent) => {
          px(e.clientX); py(e.clientY);
          pr(gsap.utils.clamp(-14, 14, (e.clientX - lastX) * 0.6));
          lastX = e.clientX;
        });
        document.querySelectorAll<HTMLElement>('.row[data-shot]').forEach((row) => {
          on(row, 'pointerenter', () => { peekImg.src = row.dataset.shot ?? ''; gsap.to(peek, { opacity: 1, scale: 1, duration: 0.4, ease: 'expo.out', overwrite: 'auto' }); });
          on(row, 'pointerleave', () => gsap.to(peek, { opacity: 0, scale: 0.6, duration: 0.3, ease: 'power2.in', overwrite: 'auto' }));
        });
      }

      /* the blue sections open out of a rounded window */
      ['.about', '.contact'].forEach((sel) => {
        gsap.fromTo(sel, { clipPath: 'inset(7% 5% 0% 5% round 48px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: sel, start: 'top bottom', end: 'top 30%', scrub: true } });
      });

      /* 6 · about */
      gsap.from(split(document.querySelector<HTMLElement>('#about h2')), { yPercent: 100, opacity: 0, stagger: 0.025, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: '#about', start: 'top 60%', once: true } });
      gsap.from('.about__role, .about__line', { y: 30, opacity: 0, stagger: 0.1, duration: 0.9, delay: 0.3, ease: 'expo.out', scrollTrigger: { trigger: '#about', start: 'top 60%', once: true } });
      gsap.from('.polaroid', { rotate: 18, y: 120, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '#about', start: 'top 60%', once: true } });
      gsap.fromTo('.portrait-frame img', { scale: 1.2, yPercent: 6 }, { scale: 1.05, yPercent: -6, ease: 'none', scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'bottom top', scrub: true } });
      const polaroid = document.querySelector<HTMLElement>('.polaroid');
      if (fine && polaroid) {
        gsap.set(polaroid, { transformPerspective: 900 });
        const rx = gsap.quickTo(polaroid, 'rotationX', { duration: 0.6, ease: 'power3.out' });
        const ry = gsap.quickTo(polaroid, 'rotationY', { duration: 0.6, ease: 'power3.out' });
        on(polaroid, 'pointermove', (e: PointerEvent) => {
          const r = polaroid.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 22);
          rx(-((e.clientY - r.top) / r.height - 0.5) * 22);
        });
        on(polaroid, 'pointerleave', () => { rx(0); ry(0); });
      }

      /* 7 · record */
      gsap.from('.job', { x: 80, opacity: 0, stagger: 0.12, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: '.jobs', start: 'top 80%', once: true } });
      // a role opens: its points slide in, and everything below re-measures
      document.querySelectorAll<HTMLDetailsElement>('.job details').forEach((d) => {
        on(d, 'toggle', () => {
          if (d.open) {
            gsap.fromTo(d.querySelectorAll('.job__body p, .job__body li'), { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07, duration: 0.6, ease: 'expo.out' });
          }
          ScrollTrigger.refresh();
        });
      });

      /* skills: groups rise, chips pop in */
      document.querySelectorAll<HTMLElement>('.skills__group').forEach((grp, i) => {
        gsap.timeline({ scrollTrigger: { trigger: '.skills__grid', start: 'top 80%', once: true }, delay: i * 0.08 })
          .from(grp, { y: 40, opacity: 0, duration: 0.8, ease: 'expo.out' })
          .from(grp.querySelectorAll('li'), { scale: 0.4, opacity: 0, stagger: 0.04, duration: 0.5, ease: 'back.out(2)' }, 0.2);
      });
      gsap.from(split(document.querySelector<HTMLElement>('#skills-head')), { yPercent: 100, opacity: 0, stagger: 0.025, duration: 0.8, ease: 'expo.out', scrollTrigger: { trigger: '.skills', start: 'top 80%', once: true } });

      gsap.from('.highlights li', { y: 30, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'expo.out', scrollTrigger: { trigger: '.highlights', start: 'top 85%', once: true } });

      /* 8 · contact: the email ripples on hover, the name rises out of the floor */
      gsap.from('.contact h2, .contact__email, .contact__row', { y: 40, opacity: 0, stagger: 0.1, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: '.contact', start: 'top 70%', once: true } });
      const email = document.querySelector<HTMLElement>('.contact__email');
      const emailChars = split(email);
      if (email) {
        on(email, 'pointerenter', () => gsap.to(emailChars, { yPercent: -28, duration: 0.22, ease: 'power2.out', stagger: 0.018, yoyo: true, repeat: 1, overwrite: 'auto' }));
      }
      gsap.from(split(document.querySelector<HTMLElement>('.contact__mark')), { yPercent: 100, stagger: 0.06, ease: 'none', scrollTrigger: { trigger: '.contact__mark', start: 'top bottom', end: 'bottom bottom', scrub: true } });

      /* headings lean with the speed of the scroll */
      const lean = gsap.quickSetter(gsap.utils.toArray('.case__title h3, .more__head h2, .index__head h2, .record h2'), 'skewY', 'deg');
      const proxy = { s: 0 };
      ScrollTrigger.create({
        start: 0, end: 'max',
        onUpdate: (s) => {
          const v = gsap.utils.clamp(-7, 7, s.getVelocity() / -350);
          if (Math.abs(v) > Math.abs(proxy.s)) {
            proxy.s = v;
            gsap.to(proxy, { s: 0, duration: 0.8, ease: 'power3', overwrite: true, onUpdate: () => lean(proxy.s) });
          }
        },
      });

      /* magnetic controls */
      if (fine) {
        document.querySelectorAll<HTMLElement>('.btn, .round, .nav__cta, .hero__hello, .mark').forEach((el) => {
          const mx = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
          const my = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
          const pull = el.classList.contains('round') ? 0.45 : 0.3;
          on(el, 'pointermove', (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            const cx = r.left + r.width / 2 - Number(gsap.getProperty(el, 'x'));
            const cy = r.top + r.height / 2 - Number(gsap.getProperty(el, 'y'));
            mx((e.clientX - cx) * pull); my((e.clientY - cy) * pull);
          });
          on(el, 'pointerenter', () => { if (el.classList.contains('round')) gsap.to(el, { scale: 1.12, duration: 0.4, ease: 'expo.out' }); });
          on(el, 'pointerleave', () => {
            gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)', overwrite: 'auto' });
            if (el.classList.contains('round')) gsap.to(el, { scale: 1, duration: 0.4, ease: 'expo.out' });
          });
        });
      }

      /* cursor: a small square that grows over things you can open */
      const cursor = document.querySelector<HTMLElement>('.cursor');
      const label = cursor?.querySelector('span');
      if (fine && cursor && label) {
        const cx = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3.out' });
        const cy = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3.out' });
        gsap.set(cursor, { scale: 0 });
        let shown = false;
        on(window, 'pointermove', (e: PointerEvent) => {
          cx(e.clientX); cy(e.clientY);
          if (!shown) { shown = true; gsap.to(cursor, { scale: 0.16, duration: 0.3 }); }
        });
        on(document, 'pointerover', (e: PointerEvent) => {
          const t = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor], .round, a, button, summary, .row, .card, .polaroid, .skills li');
          let scale = 0.16;
          const text = t?.dataset.cursor ?? '';
          if (text) scale = 1;
          else if (t?.classList.contains('round')) scale = 0;
          else if (t) scale = 0.42;
          label.textContent = text;
          cursor.classList.toggle('has-label', !!text);
          gsap.to(cursor, { scale, duration: 0.45, ease: 'expo.out', overwrite: 'auto' });
        });
        on(document.documentElement, 'pointerleave', () => { shown = false; gsap.to(cursor, { scale: 0, duration: 0.3 }); });
      }
    });

    // layout settles after fonts load
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => { ctx.revert(); cleanups.forEach((f) => f()); };
  }, []);

  return null;
}
