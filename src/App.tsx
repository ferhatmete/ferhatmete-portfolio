import { useEffect, useState } from "react";
import { contact, copy, type Lang } from "./content";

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

const anchorId = (company: string) =>
  company.toLowerCase().startsWith("igo") ? "igo" : company.toLowerCase().replace(/[^a-z]/g, "");
const projectId = (name: string) => name.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang);
  const t = copy[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = lang === "tr" ? "Ferhat Mete · Frontend Developer" : "Ferhat Mete · Frontend Developer";
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

  const toggle = () => setLang(lang === "tr" ? "en" : "tr");

  return (
    <>
      <a className="skip" href="#main">
        {lang === "tr" ? "İçeriğe geç" : "Skip to content"}
      </a>

      <header className="topbar">
        <div className="wrap topbar-inner">
          <a href="#top" className="brand" aria-label="Ferhat Mete">
            <span className="brand-mark" aria-hidden="true">fm</span>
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
        <section className="hero wrap" id="top">
          <div className="hero-text">
            <div className="hello">
              <img src="/photo.jpg" alt="" width="56" height="56" />
              <p>{t.hero.greeting}</p>
            </div>
            <h1>{t.hero.headline}</h1>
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

          <aside className="log" aria-labelledby="log-title">
            <h2 id="log-title">{t.log.title}</h2>
            <ol>
              {t.log.items.map((item, i) => (
                <li key={item.text} className={i === 0 ? "latest" : undefined}>
                  <time dateTime={item.iso}>{item.date}</time>
                  <a href={item.href}>{item.text}</a>
                </li>
              ))}
            </ol>
          </aside>
        </section>

        <section className="section wrap" id="experience" aria-labelledby="exp-title">
          <div className="section-head">
            <h2 id="exp-title">{t.experience.title}</h2>
            <p>{t.experience.intro}</p>
          </div>
          <ol className="jobs">
            {t.experience.jobs.map((job) => (
              <li key={job.company} id={anchorId(job.company)} className="job">
                <div className="job-when">
                  <time dateTime={job.start}>{job.period}</time>
                </div>
                <div className="job-body">
                  <h3>
                    {job.company}
                    <span className="job-role">{job.role}</span>
                  </h3>
                  <p className="job-summary">{job.summary}</p>
                  <ul>
                    {job.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  {job.stack.length > 0 && <p className="stack">{job.stack.join(", ")}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section wrap" id="projects" aria-labelledby="proj-title">
          <div className="section-head">
            <h2 id="proj-title">{t.projects.title}</h2>
            <p>{t.projects.intro}</p>
          </div>
          <div className="projects">
            {t.projects.items.map((p, i) => (
              <article key={p.name} id={projectId(p.name)} className={i === 0 ? "project featured" : "project"}>
                <header>
                  <h3>{p.name}</h3>
                  <p className="tagline">{p.tagline}</p>
                  <ul className="facts">
                    {p.facts.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </header>
                <p>{p.description}</p>
                <ul className="points">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <a className="store" href={p.url} target="_blank" rel="noopener noreferrer">
                  {t.projects.store}
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section wrap two-col" aria-label={`${t.skills.title}, ${t.education.title}`}>
          <div>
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
          <div>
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
          <div className="wrap">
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
