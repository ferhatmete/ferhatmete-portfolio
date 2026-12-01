import { Fragment, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { contact, copy, type Lang } from "./content";
import {
  prefersReducedMotion,
  useCountUp,
  useElementProgress,
  useInView,
  usePointerSpotlight,
  useRevealAll,
  useScrollProgress,
  useTilt,
} from "./hooks";

const STORAGE_KEY = "fm-lang";

function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (fromUrl === "en" || fromUrl === "tr") return fromUrl;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "tr") return saved;
  } catch {
    /* storage unavailable */
  }
  return navigator.language?.toLowerCase().startsWith("tr") ? "tr" : "en";
}

type Copy = (typeof copy)["tr"];
type UI = Copy["ui"];

const anchorId = (company: string) =>
  company.toLowerCase().startsWith("igo") ? "igo" : company.toLowerCase().replace(/[^a-z]/g, "");
const projectId = (name: string) => name.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
const css = (vars: Record<string, string | number>) => vars as CSSProperties;

/* ---------- Hero headline: words rise in one after another ---------- */
function Headline({ text }: { text: string }) {
  return (
    <h1 className="headline" aria-label={text}>
      {text.split(" ").map((w, i, all) => (
        <Fragment key={`${w}-${i}`}>
          <span className={i >= all.length - 4 ? "word accent" : "word"} aria-hidden="true" style={css({ "--i": i })}>
            <span>{w}</span>
          </span>
          {i < all.length - 1 ? " " : null}
        </Fragment>
      ))}
    </h1>
  );
}

/* ---------- Shipment tracker: a parcel travels from the oldest stop up to the newest ---------- */
function Tracker({ t }: { t: Copy }) {
  const items = t.log.items;
  const n = items.length;
  const [step, setStep] = useState(() => (prefersReducedMotion() ? n : 0));
  const listRef = useRef<HTMLOListElement>(null);
  const [dotY, setDotY] = useState<number | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setStep(n);
      return;
    }
    setStep(0);
    let id = 0;
    const start = window.setTimeout(() => {
      let s = 0;
      id = window.setInterval(() => {
        s += 1;
        setStep(s);
        if (s >= n) window.clearInterval(id);
      }, 800);
    }, 900);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(id);
    };
  }, [n, items]);

  // stop i (0 = newest, at the top) is reached when step >= n - i
  const reached = (i: number) => step >= n - i;
  const current = Math.max(0, n - step); // index the parcel sits at; n = below the last stop

  useLayoutEffect(() => {
    const place = () => {
      const ol = listRef.current;
      if (!ol) return;
      const lis = ol.querySelectorAll<HTMLLIElement>(":scope > li");
      if (current >= n) {
        const last = lis[n - 1];
        setDotY(last ? last.offsetTop + last.offsetHeight + 10 : 0);
      } else {
        const li = lis[current];
        setDotY(li ? li.offsetTop - 3 : 0);
      }
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [current, n, items]);

  return (
    <aside className="tracker" aria-labelledby="tracker-title">
      <div className="tracker-head">
        <h2 id="tracker-title">{t.log.title}</h2>
        <span className="tracking-no">{t.ui.tracking}</span>
      </div>
      <ol ref={listRef} style={css({ "--fill": n ? Math.min(1, step / n) : 0 })}>
        {items.map((item, i) => (
          <li key={item.text} className={reached(i) ? "done" : undefined}>
            <span className="stop" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path d="M3.5 8.5l3 3 6-7" />
              </svg>
            </span>
            <time dateTime={item.iso}>{item.date}</time>
            <a href={item.href}>{item.text}</a>
            <span className="state">{reached(i) ? t.ui.delivered : t.ui.inTransit}</span>
          </li>
        ))}
        {dotY !== null && (
          <span
            className={`parcel${step >= n ? " arrived" : ""}`}
            aria-hidden="true"
            style={{ transform: `translateY(${dotY}px)` }}
          >
            <svg viewBox="0 0 24 24">
              <path d="M12 2l9 5v10l-9 5-9-5V7z" />
              <path d="M3 7l9 5 9-5M12 12v10" />
            </svg>
          </span>
        )}
      </ol>
    </aside>
  );
}

/* ---------- Animated stat ---------- */
function Stat({ value, decimals = 0, suffix, label, lang, start }: Copy["stats"][number] & { lang: Lang; start: boolean }) {
  const v = useCountUp(value, start);
  const shown = v.toLocaleString(lang === "tr" ? "tr-TR" : "en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return (
    <div className="stat">
      <strong>
        {shown}
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  );
}

/* ---------- Phone illustrations (decorative) ---------- */
function CaloriePhone({ ui }: { ui: UI }) {
  return (
    <div className="phone calorie" aria-hidden="true">
      <div className="notch" />
      <div className="screen">
        <div className="app-bar">
          <span className="app-dot" /> CalorieSignal
        </div>
        <div className="plate">
          <div className="food f1" />
          <div className="food f2" />
          <div className="food f3" />
          <div className="scanline" />
          <span className="scan-label">{ui.scanning}</span>
        </div>
        <div className="kcal">
          <b>520</b> {ui.kcal}
        </div>
        <ul className="macros">
          {ui.macros.map((m, i) => (
            <li
              key={m}
              style={css({ "--w": ["72%", "48%", "30%"][i], "--c": ["#7a9cff", "#3ddc97", "#ffb547"][i], "--i": i })}
            >
              <span>{m}</span>
              <i />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const STARS: [number, number][] = [
  [14, 34], [30, 20], [48, 28], [63, 14], [80, 26], [70, 44], [50, 48],
];

function AsteriaPhone({ ui }: { ui: UI }) {
  return (
    <div className="phone asteria" aria-hidden="true">
      <div className="notch" />
      <div className="screen">
        <div className="app-bar">
          <span className="app-dot" /> Asteria
        </div>
        <svg className="constellation" viewBox="0 0 94 60">
          <polyline points={STARS.map((p) => p.join(",")).join(" ")} />
          {STARS.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.9" style={css({ "--i": i })} />
          ))}
        </svg>
        <div className="wheel">
          {["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"].map((z) => z + "\uFE0E").map((z, i) => (
            <span key={z} style={css({ "--a": `${i * 30}deg` })}>
              {z}
            </span>
          ))}
          <div className="tarot">
            <div className="tarot-inner">
              <div className="tarot-back" />
              <div className="tarot-front">
                <span>✦</span>
                <small>{ui.card}</small>
              </div>
            </div>
          </div>
        </div>
        <p className="reading">{ui.daily}</p>
      </div>
    </div>
  );
}

/* ---------- Project card with pointer tilt ---------- */
function ProjectCard({ p, featured, store, ui }: { p: Copy["projects"]["items"][number]; featured: boolean; store: string; ui: UI }) {
  const tilt = useTilt<HTMLElement>(4);
  return (
    <article ref={tilt} id={projectId(p.name)} className={featured ? "project featured" : "project"} data-reveal>
      <div className="project-glow" aria-hidden="true" />
      <div className="project-art">{featured ? <CaloriePhone ui={ui} /> : <AsteriaPhone ui={ui} />}</div>
      <div className="project-body">
        <h3>{p.name}</h3>
        <p className="tagline">{p.tagline}</p>
        <ul className="facts">
          {p.facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <p className="desc">{p.description}</p>
        <ul className="points">
          {p.points.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>
        <a className="store" href={p.url} target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 3.4l10.6 8.6L5 20.6c-.6-.2-1-.8-1-1.5V4.9c0-.7.4-1.3 1-1.5z" />
            <path d="M15.6 12l3.5-2.8 1.9 1.1c.9.5.9 1.9 0 2.4l-1.9 1.1z" />
          </svg>
          {store}
        </a>
      </div>
    </article>
  );
}

/* ---------- Experience timeline with a scroll-linked line ---------- */
function Jobs({ jobs }: { jobs: Copy["experience"]["jobs"] }) {
  const [ref, p] = useElementProgress<HTMLOListElement>();
  return (
    <ol className="jobs" ref={ref} style={css({ "--p": p })}>
      {jobs.map((job) => (
        <li key={job.company} id={anchorId(job.company)} className="job" data-reveal>
          <span className="job-node" aria-hidden="true" />
          <div className="job-when">
            <time dateTime={job.start}>{job.period}</time>
          </div>
          <div className="job-card">
            <h3>
              {job.company}
              <span className="job-role">{job.role}</span>
            </h3>
            <p className="job-summary">{job.summary}</p>
            <ul className="job-points">
              {job.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            {job.stack.length > 0 && (
              <ul className="chips">
                {job.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang);
  const t = copy[lang];
  const progress = useScrollProgress();
  const [statsRef, statsSeen] = useInView<HTMLDivElement>(0.4);
  usePointerSpotlight();
  useRevealAll([lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

  const toggle = () => setLang(lang === "tr" ? "en" : "tr");
  const marquee = Array.from(new Set(t.skills.groups.flatMap((g) => g.items)));

  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <div className="backdrop" aria-hidden="true">
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="blob b3" />
        <div className="grid" />
        <div className="spotlight" />
      </div>

      <a className="skip" href="#main">
        {t.ui.skip}
      </a>

      <header className="topbar">
        <div className="wrap topbar-inner">
          <a href="#top" className="brand" aria-label="Ferhat Mete">
            <span className="brand-mark" aria-hidden="true">
              fm
            </span>
            <span>Ferhat Mete</span>
          </a>
          <nav aria-label={lang === "tr" ? "Bölümler" : "Sections"}>
            <a href="#experience">{t.nav.experience}</a>
            <a href="#projects">{t.nav.projects}</a>
            <a href="#contact">{t.nav.contact}</a>
          </nav>
          <div className="topbar-actions">
            <button type="button" className="lang" onClick={toggle} lang={lang === "tr" ? "en" : "tr"}>
              {t.nav.langSwitch}
            </button>
            <a className="btn btn-small" href={contact.cv[lang]} download>
              {t.nav.cv}
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero wrap" id="top" key={lang}>
          <div className="hero-text">
            <div className="hello">
              <span className="avatar">
                <img src="/photo.jpg" alt="" width="52" height="52" />
              </span>
              <p>{t.hero.greeting}</p>
            </div>
            <Headline text={t.hero.headline} />
            <p className="lead">{t.hero.body}</p>
            <div className="cta">
              <a className="btn" href={contact.cv[lang]} download>
                {t.hero.ctaCv}
              </a>
              <a className="btn btn-ghost" href={`mailto:${contact.email}`}>
                {t.hero.ctaMail}
              </a>
            </div>
            <p className="status">
              <span className="dot" aria-hidden="true" />
              {t.hero.open}
            </p>
          </div>
          <Tracker t={t} />
        </section>

        <div className="stats wrap" ref={statsRef}>
          {t.stats.map((s) => (
            <Stat key={s.label} {...s} lang={lang} start={statsSeen} />
          ))}
        </div>

        <section className="marquee" aria-label={t.ui.stackLabel}>
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <ul key={k} aria-hidden={k === 1 ? "true" : undefined}>
                {marquee.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            ))}
          </div>
        </section>

        <section className="section wrap" id="experience" aria-labelledby="exp-title">
          <div className="section-head" data-reveal>
            <h2 id="exp-title">{t.experience.title}</h2>
            <p>{t.experience.intro}</p>
          </div>
          <Jobs jobs={t.experience.jobs} />
        </section>

        <section className="section wrap" id="projects" aria-labelledby="proj-title">
          <div className="section-head" data-reveal>
            <h2 id="proj-title">{t.projects.title}</h2>
            <p>{t.projects.intro}</p>
          </div>
          <div className="projects">
            {t.projects.items.map((p, i) => (
              <ProjectCard key={p.name} p={p} featured={i === 0} store={t.projects.store} ui={t.ui} />
            ))}
          </div>
        </section>

        <section className="section wrap two-col" aria-label={`${t.skills.title}, ${t.education.title}`}>
          <div data-reveal>
            <h2>{t.skills.title}</h2>
            <div className="skills">
              {t.skills.groups.map((g) => (
                <div key={g.name}>
                  <h3>{g.name}</h3>
                  <ul>
                    {g.items.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div data-reveal>
            <h2>{t.education.title}</h2>
            <ul className="edu">
              {t.education.items.map((e) => (
                <li key={e.school}>
                  <strong>{e.school}</strong>
                  <span>{e.detail}</span>
                  <span className="muted">{e.period}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="wrap" data-reveal>
            <h2 id="contact-title">{t.contact.title}</h2>
            <p>{t.contact.body}</p>
            <a className="mail" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <ul className="contact-links">
              <li>
                <a href={`tel:${contact.phone}`}>{contact.phoneLabel[lang]}</a>
              </li>
              <li>
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={contact.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a href={contact.cv[lang]} download>
                  {t.nav.cv}
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <p>
          © {new Date().getFullYear()} Ferhat Mete. {t.footer}
        </p>
      </footer>
    </>
  );
}
