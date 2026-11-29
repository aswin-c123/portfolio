'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap';
import { CustomCursor } from './cursor';
import { Preloader } from './preloader';
import { Hero } from './hero';
import { About } from './about';
import { Skills } from './skills';
import { Projects } from './projects';
import { Experience } from './experience';
import { Contact } from './contact';
import { AdminDialog } from './admin-dialog';
import { PROFILE, type ProjectItem } from './data';

const NAV_LINKS = [
  { label: 'About', target: 'about' },
  { label: 'Skills', target: 'skills' },
  { label: 'Work', target: 'projects' },
  { label: 'Journey', target: 'experience' },
  { label: 'Contact', target: 'contact' },
];

export function Portfolio({ initialProjects }: { initialProjects: ProjectItem[] }) {
  const [projects, setProjects] = useState(initialProjects);
  const [loaded, setLoaded] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Smooth scroll + GSAP ScrollTrigger sync
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    lenis.stop(); // hold scroll while preloader is visible

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Nav appear
  useEffect(() => {
    if (!loaded) return;
    lenisRef.current?.start();
    gsap.fromTo(
      '.site-nav',
      { y: -60, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.2 }
    );
    // refresh triggers after layout settles
    const t = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => clearTimeout(t);
  }, [loaded]);

  const scrollTo = useCallback((id: string) => {
    lenisRef.current?.scrollTo(`#${id}`, { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
  }, []);

  const refreshProjects = useCallback(async () => {
    try {
      const res = await fetch('/api/projects', { cache: 'no-store' });
      if (res.ok) setProjects(await res.json());
      ScrollTrigger.refresh();
    } catch {
      // silent
    }
  }, []);

  return (
    <div className="grain relative min-h-screen bg-[#0a0a0b] text-[#f2f2ee]">
      <CustomCursor />
      <Preloader onDone={() => setLoaded(true)} />

      {/* Nav */}
      <header className="site-nav fixed inset-x-0 top-0 z-50 opacity-0">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 backdrop-blur-md md:px-12">
          <button
            onClick={() => scrollTo('hero')}
            className="font-display text-lg font-bold tracking-tight text-[#f2f2ee]"
            aria-label="Back to top"
          >
            AC<span className="text-[#d9ff3f]">.</span>
          </button>
          <div className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((l) => (
              <button
                key={l.target}
                onClick={() => scrollTo(l.target)}
                className="link-sweep font-mono text-xs uppercase tracking-widest text-[#8f8f8a] transition-colors hover:text-[#f2f2ee]"
              >
                {l.label}
              </button>
            ))}
          </div>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/15 px-4 py-2 font-mono text-xs uppercase tracking-widest text-[#f2f2ee] transition-colors duration-300 hover:border-[#d9ff3f] hover:text-[#d9ff3f]"
          >
            @{PROFILE.githubUser}
          </a>
        </nav>
      </header>

      {/* Mobile quick nav */}
      <div className="fixed inset-x-0 bottom-0 z-50 flex justify-center pb-3 md:hidden">
        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-[#0a0a0b]/85 px-2 py-1.5 backdrop-blur-md">
          {NAV_LINKS.map((l) => (
            <button
              key={l.target}
              onClick={() => scrollTo(l.target)}
              className="rounded-full px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-[#8f8f8a] active:bg-white/10 active:text-[#d9ff3f]"
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      <main>
        <Hero active={loaded} onExplore={() => scrollTo('about')} onContact={() => scrollTo('contact')} />
        <About />
        <Skills />
        <Projects projects={projects} onOpenAdmin={() => setAdminOpen(true)} />
        <Experience />
        <Contact onOpenAdmin={() => setAdminOpen(true)} />
      </main>

      <AdminDialog open={adminOpen} onOpenChange={setAdminOpen} onProjectsChanged={refreshProjects} />
    </div>
  );
}
