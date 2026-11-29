'use client';

import { useEffect, useRef } from 'react';
import { gsap } from './gsap';
import { ExternalLink, Github, Plus } from 'lucide-react';
import type { ProjectItem } from './data';

interface ProjectsProps {
  projects: ProjectItem[];
  onOpenAdmin: () => void;
}

export function Projects({ projects, onOpenAdmin }: ProjectsProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.projects-head',
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 0.9,
          ease: 'power4.out',
          scrollTrigger: { trigger: root, start: 'top 72%' },
        }
      );
      gsap.fromTo(
        '.project-row',
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.project-list', start: 'top 78%', once: true },
        }
      );
    }, root);
    return () => ctx.revert();
  }, [projects]);

  return (
    <section ref={rootRef} id="projects" className="relative px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-14 flex items-end justify-between">
          <div className="overflow-hidden">
            <h2 className="projects-head font-display text-5xl font-bold tracking-tighter text-[#f2f2ee] md:text-7xl">
              Selected <span className="font-serif-accent italic text-[#d9ff3f]">work</span>
            </h2>
          </div>
          <div className="hidden items-center gap-6 md:flex">
            <span className="font-mono text-xs uppercase tracking-widest text-[#8f8f8a]">03 — Projects</span>
            <button
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-2 rounded-full border border-[#d9ff3f]/40 px-4 py-2 font-mono text-xs uppercase tracking-widest text-[#d9ff3f] transition-colors duration-300 hover:bg-[#d9ff3f] hover:text-[#0a0a0b]"
            >
              <Plus className="h-3.5 w-3.5" />
              Add project
            </button>
          </div>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 p-16 text-center">
            <p className="font-display text-xl text-[#8f8f8a]">No projects yet — add your first one.</p>
            <button
              onClick={onOpenAdmin}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#d9ff3f] px-6 py-3 font-display text-sm font-semibold uppercase tracking-wide text-[#0a0a0b]"
            >
              <Plus className="h-4 w-4" /> Add project
            </button>
          </div>
        ) : (
          <div className="project-list">
            {projects.map((p, i) => {
              const tech = p.tech ? p.tech.split(',').map((t) => t.trim()).filter(Boolean) : [];
              return (
                <article
                  key={p.id}
                  className="project-row group relative border-t border-white/10 py-8 transition-colors duration-300 last:border-b hover:bg-white/[0.02] md:py-10"
                >
                  <div className="grid gap-5 md:grid-cols-[80px_1fr_auto] md:items-start md:gap-8">
                    <span className="font-mono text-sm text-[#8f8f8a] transition-colors duration-300 group-hover:text-[#d9ff3f]">
                      /{String(i + 1).padStart(2, '0')}
                    </span>

                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-display text-2xl font-bold tracking-tight text-[#f2f2ee] transition-transform duration-300 group-hover:translate-x-2 md:text-3xl">
                          {p.title}
                        </h3>
                        {p.featured && (
                          <span className="rounded-full bg-[#d9ff3f]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#d9ff3f]">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#8f8f8a] md:text-base">
                        {p.description}
                      </p>
                      {tech.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {tech.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-[#b5b5b0]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-3 md:mt-1">
                      {p.repoUrl && (
                        <a
                          href={p.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${p.title} GitHub repository`}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[#f2f2ee] transition-all duration-300 hover:border-[#d9ff3f] hover:bg-[#d9ff3f] hover:text-[#0a0a0b]"
                        >
                          <Github className="h-4.5 w-4.5" />
                        </a>
                      )}
                      {p.liveUrl && (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${p.title} live demo`}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[#f2f2ee] transition-all duration-300 hover:border-[#d9ff3f] hover:bg-[#d9ff3f] hover:text-[#0a0a0b]"
                        >
                          <ExternalLink className="h-4.5 w-4.5" />
                        </a>
                      )}
                      {!p.repoUrl && !p.liveUrl && (
                        <span className="font-mono text-xs text-[#8f8f8a]/60">Private build</span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-10 flex justify-center md:hidden">
          <button
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-2 rounded-full border border-[#d9ff3f]/40 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-[#d9ff3f]"
          >
            <Plus className="h-3.5 w-3.5" /> Add project
          </button>
        </div>
      </div>
    </section>
  );
}
