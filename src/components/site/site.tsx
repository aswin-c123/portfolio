import { ALL, CASES, HIGHLIGHTS, JOBS, MORE, PROFILE, SKILLS } from './data';
import { HireReadyDiagram, IssuePilotDiagram, SupportDiagram } from './diagrams';
import { Motion } from './motion';

const DIAGRAMS = { issuepilot: IssuePilotDiagram, hireready: HireReadyDiagram, support: SupportDiagram };

const Dots = () => <i className="dots" aria-hidden="true" />;

// a scrolling band; the second copy only exists to make the loop seamless
function Marquee({ items, field }: { items: string[]; field?: boolean }) {
  const set = (hidden: boolean) => (
    <div className="marquee__set" aria-hidden={hidden || undefined}>
      {items.map((t) => <span key={t}>{t}<i /></span>)}
    </div>
  );
  return (
    <div className={field ? 'marquee marquee--field' : 'marquee'} role="presentation">
      <div className="marquee__track">{set(false)}{set(true)}</div>
    </div>
  );
}

export function Site() {
  return (
    <>
      <a className="skip" href="#main">skip to content</a>
      <div className="loader" aria-hidden="true"><span className="loader__count">0</span><i className="loader__bar" /></div>
      <i className="progress" aria-hidden="true" />
      <div className="cursor" aria-hidden="true"><span /></div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <div className="peek" aria-hidden="true"><img alt="" /></div>

      <header className="nav" id="nav">
        <a className="mark" href="#top" aria-label="Aswin C, back to top">ac</a>
        <nav aria-label="Sections">
          <ul className="nav__links">
            <li><a href="#work"><Dots />Work</a></li>
            <li><a href="#all"><Dots />Projects</a></li>
            <li><a href="#about"><Dots />About</a></li>
            <li><a href="#skills"><Dots />Skills</a></li>
            <li><a href="#contact"><Dots />Contact</a></li>
            <li><a className="nav__cta" href={PROFILE.github}><Dots />GitHub</a></li>
          </ul>
        </nav>
      </header>

      <main id="main">
        {/* 1 · the name in a selection frame */}
        <section className="hero field" id="top" aria-labelledby="hero-head">
          <canvas className="hero__grid" aria-hidden="true" />
          <div className="hero__guides" aria-hidden="true">
            <i className="v1" /><i className="v2" /><i className="h1" /><i className="h2" />
            <span className="crop crop--tl" /><span className="crop crop--tr" /><span className="crop crop--bl" /><span className="crop crop--br" />
            <span className="handle handle--a" /><span className="handle handle--b" /><span className="handle handle--c" /><span className="handle handle--d" />
          </div>
          <a className="hero__hello" href={`mailto:${PROFILE.email}`}>Say hello</a>
          <div className="hero__name"><h1 id="hero-head" className="split">{PROFILE.name}</h1></div>
          <div className="hero__foot">
            <p className="lead">{PROFILE.role}</p>
            <div className="hero__actions">
              <a className="btn btn--solid" href={`mailto:${PROFILE.email}`}>Email me</a>
              <a className="btn btn--line" href="#work">See the work</a>
            </div>
          </div>
        </section>

        {/* 2 · the burst: squares converge into one, which grows until the page turns white */}
        <div className="burst field" id="burst" aria-hidden="true"><div className="burst__stage"><canvas /></div></div>

        {/* 3 · three cases */}
        {CASES.map((c, i) => {
          const Diagram = DIAGRAMS[c.diagram];
          return (
          <section className="case container" id={i === 0 ? 'work' : undefined} aria-labelledby={c.id} key={c.id}>
            {i === 0 && <h2>Three systems I’m proud of</h2>}
            <ul className="tags">{c.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className="case__stage">
              <div className="case__about">
                <p>{c.summary}</p>
                <dl className="case__facts">
                  {c.facts.map((f) => (
                    <div key={f.label}><dt data-count={f.count}>{f.value}</dt><dd>{f.label}</dd></div>
                  ))}
                </dl>
              </div>
              <div className="case__visual">
                <div className="orbit" aria-hidden="true" />
                <figure className={i % 2 ? 'card card--alt' : 'card'}>
                  <Diagram label={c.diagramLabel} />
                  <figcaption>{c.caption}</figcaption>
                </figure>
              </div>
            </div>
            <div className="case__title">
              <h3 id={c.id} className="split">{c.title}</h3>
              <div className="case__links">
                {c.live && <a className="round" href={c.live}>Live demo</a>}
                <a className="round" href={c.repo}>View code</a>
              </div>
            </div>
          </section>
          );
        })}

        <Marquee items={['RAG pipelines', 'AI agents', 'Evals', 'LLM ops', 'Go', 'FastAPI']} />

        {/* 4 · more work, fanned */}
        <section className="more container" id="more" aria-labelledby="more-head">
          <div className="more__head">
            <h2 id="more-head">More things I built</h2>
            <p>Three of these are live.</p>
          </div>
          <div className="fan">
            {MORE.map((m) => (
              <figure className="tile" key={m.title}>
                <a href={m.href} data-cursor="View">
                  <span className="sticker">{m.sticker}</span>
                  {m.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={m.image} alt={m.alt} loading="lazy" width={1440} height={900} />
                  ) : (
                    <span className="tile__type"><strong>{m.title}</strong><span>{m.blurb}</span></span>
                  )}
                </a>
                <figcaption>{m.title}<span>{m.sub}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 5 · every project */}
        <section className="index container" id="all" aria-labelledby="all-head">
          <div className="index__head">
            <h2 id="all-head">All projects</h2>
            <p>{ALL.length} projects, newest first.</p>
          </div>
          <ul className="rows">
            {ALL.map((p) => (
              <li className="row" key={p.name} data-shot={p.shot}>
                <h3>{p.name}</h3>
                <p>{p.what}</p>
                <span>{p.year}</span>
                <div className="row__links">
                  {p.live && <a href={p.live}>Live</a>}
                  {p.code ? <a href={p.code}>Code</a> : <span>Private</span>}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <Marquee items={['Open to work', 'Kochi, India', 'Onsite or remote']} field />

        {/* 6 · about, on the field */}
        <section className="about field" id="about" aria-labelledby="about-head">
          <div className="container about__grid">
            <div>
              <h2 id="about-head" className="split">Hello, I’m Aswin C.</h2>
              <p className="about__role">{PROFILE.role}</p>
              <div className="about__line"><span>{PROFILE.line}</span><strong>{PROFILE.location}</strong></div>
            </div>
            <figure className="polaroid">
              <div className="portrait-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/aswin-portrait.jpg" alt="Portrait of Aswin C" loading="lazy" />
              </div>
            </figure>
          </div>
        </section>

        {/* 7 · record */}
        <section className="record container" aria-labelledby="record-head">
          <div>
            <p className="big" data-count="300" data-suffix="+">300+</p>
            <p>LeetCode problems solved</p>
            <div className="highlights">
              <h3>Highlights</h3>
              <ul>
                {HIGHLIGHTS.map((h) => <li key={h.title}><strong>{h.title}</strong><p>{h.line}</p></li>)}
              </ul>
            </div>
          </div>
          <div>
            <h2 id="record-head">Where I’ve worked</h2>
            <ul className="jobs">
              {JOBS.map((j) => (
                <li className="job" key={j.company}>
                  <details>
                    <summary>
                      <div><strong>{j.company}</strong><span>{j.role}</span></div>
                      <time>{j.when}</time>
                      <i className="job__toggle" aria-hidden="true" />
                    </summary>
                    <div className="job__body">
                      <p>{j.where}</p>
                      <ul>{j.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 8 · skills */}
        <section className="skills container" id="skills" aria-labelledby="skills-head">
          <h2 id="skills-head">What I work with</h2>
          <dl className="skills__grid">
            {SKILLS.map((g) => (
              <div className="skills__group" key={g.group}>
                <dt>{g.group}</dt>
                <dd><ul>{g.items.map((it) => <li key={it}>{it}</li>)}</ul></dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 9 · contact */}
        <section className="contact field" id="contact" aria-labelledby="contact-head">
          <div className="container">
            <h2 id="contact-head">Hiring for AI or backend?</h2>
            <a className="contact__email" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <div className="contact__row">
              <a className="btn btn--solid" href={PROFILE.phoneHref}>{PROFILE.phone}</a>
              <a className="btn btn--line" href={PROFILE.github}>GitHub</a>
              <a className="btn btn--line" href={PROFILE.linkedin}>LinkedIn</a>
            </div>
            <div className="contact__foot"><span>Aswin C, Kochi</span><span>Onsite or remote</span></div>
          </div>
          <p className="contact__mark" aria-hidden="true">Aswin C</p>
        </section>
      </main>

      <Motion />
    </>
  );
}
