import { projects } from "./data/projects";

const githubUrl = "https://github.com/pudgynator";
const linkedinUrl = "https://www.linkedin.com/in/maria-dobrydnyk-b92253390/";

const shell = "px-[clamp(1.25rem,4vw,3rem)]";
const grid = "grid grid-cols-12 gap-x-6";
const mono = "font-mono text-[13px] tracking-[0.06em] uppercase";
const display = "font-[800] leading-none tracking-[-0.03em] uppercase";
const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent";
const navLink = `${mono} no-underline hover:text-accent ${focusRing}`;
const textLink = `font-mono text-[13px] underline underline-offset-4 hover:text-accent ${focusRing}`;

function App() {
  return (
    <>
      <header
        className={`${shell} sticky top-0 z-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b-2 border-line bg-bg/95 py-5 backdrop-blur-[6px]`}
      >
        <a
          className={`text-[18px] font-[800] tracking-[-0.01em] uppercase no-underline ${focusRing}`}
          href="#top"
        >
          Maria Dobrydnyk
        </a>
        <nav className="flex flex-wrap gap-x-7 gap-y-2" aria-label="Page">
          <a className={navLink} href="#work">
            Work
          </a>
          <a className={navLink} href="#about">
            About
          </a>
          <a className={navLink} href={githubUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className={navLink} href={linkedinUrl} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </nav>
      </header>

      <main id="top">
        <section
          className={`${shell} ${grid} gap-y-8 border-b border-line pt-[clamp(3rem,8vw,4.5rem)] pb-[clamp(3rem,7vw,4rem)]`}
        >
          <p className={`${mono} col-span-12 text-accent md:col-span-3`}>
            CS student · NUWEE
            <br />
            Full-stack web
          </p>
          <h1
            className={`${display} col-span-12 text-[clamp(3.25rem,9vw,6.5rem)] leading-[0.95] tracking-[-0.04em] md:col-span-9 md:col-start-4`}
          >
            Hello,
            <br />
            I build
            <br />
            web things.
          </h1>
          <p className="col-span-12 max-w-[36rem] text-[20px] leading-[1.45] md:col-span-6 md:col-start-4">
            Third-year computer science student at NUWEE, focusing on full-stack
            web development. The projects below are practice: face search with a machine learning
            model and a vector database, authenticated chat
            with its own API, state and dates in a habit tracker, sockets in a
            smaller chat, and layout work in static pages.
          </p>
          <div className="col-span-12 flex flex-wrap gap-4 md:col-span-9 md:col-start-4">
            <a
              className={`inline-block bg-ink px-6 py-[0.85rem] text-[15px] font-semibold tracking-[0.04em] text-bg uppercase no-underline hover:bg-accent ${focusRing}`}
              href="#work"
            >
              See the work ↓
            </a>
            <a
              className={`inline-block border-2 border-line px-6 py-[0.75rem] text-[15px] font-semibold tracking-[0.04em] uppercase no-underline hover:border-accent hover:text-accent ${focusRing}`}
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </section>

        <section id="work" className={shell} aria-labelledby="work-heading">
          <div className={`${grid} items-end gap-y-2 border-b border-line pt-7 pb-5`}>
            <h2 id="work-heading" className={`${mono} col-span-12 text-[15px] font-medium md:col-span-6`}>
              Selected work — {String(projects.length).padStart(2, "0")} projects
            </h2>
            <p className="col-span-12 text-[15px] text-muted md:col-span-6">
              The messaging app is one product in two repositories: the React
              client and the Express server.
            </p>
          </div>
          <ol>
            {projects.map((project, i) => (
              <li
                key={project.id}
                className={
                  i === projects.length - 1
                    ? "border-b-2 border-line"
                    : "border-b border-line"
                }
              >
                <article id={project.id} className={`${grid} gap-y-4 py-10`}>
                  <div className="col-span-12 flex items-baseline gap-4 md:col-span-3 md:flex-col md:items-start md:gap-2">
                    <span className="text-[clamp(3rem,6vw,4.5rem)] leading-none font-[800] tracking-[-0.04em] text-accent">
                      {project.index}
                    </span>
                    <span className={`${mono} text-[12px] text-muted`}>
                      {project.kind}
                    </span>
                  </div>
                  <div className="col-span-12 flex flex-col gap-[0.85rem] md:col-span-6">
                    <h3 className={`${display} text-[clamp(1.75rem,3.2vw,2.5rem)]`}>
                      {project.title}
                    </h3>
                    <p className="max-w-[42rem]">{project.summary}</p>
                    <ul className="flex flex-col gap-[0.35rem] text-[15px] text-soft">
                      {project.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span aria-hidden="true">—</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="col-span-12 flex flex-col gap-[1.1rem] md:col-span-3">
                    <p
                      className="font-mono text-[13px] leading-[1.7] text-muted"
                      aria-label="Technologies"
                    >
                      {project.stack.join(" · ")}
                    </p>
                    <div className="flex flex-col gap-[0.35rem]">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          className={textLink}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {link.label}
                          <span aria-hidden="true"> ↗</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section
          id="about"
          className={`${shell} ${grid} gap-y-6 border-b border-line pt-14 pb-16`}
          aria-labelledby="about-heading"
        >
          <h2 id="about-heading" className={`${mono} col-span-12 text-[15px] font-medium md:col-span-3`}>
            About
          </h2>
          <p className="col-span-12 text-[22px] leading-[1.4] tracking-[-0.01em] md:col-span-6">
            I'm Maria, studying computer science in Rivne. I like building the
            whole thing — the API, the interface and the layout that holds them
            together.
          </p>
          <div className="col-span-12 flex flex-col gap-[0.35rem] md:col-span-3">
            <a className={textLink} href={githubUrl} target="_blank" rel="noreferrer">
              github.com/pudgynator ↗
            </a>
            <a className={textLink} href={linkedinUrl} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </section>
      </main>

      <footer
        className={`${shell} ${mono} flex flex-wrap justify-between gap-x-6 gap-y-2 pt-5 pb-8 text-[12px] text-muted`}
      >
        <p>Maria · pudgynator</p>
        <p>Rivne, Ukraine · {new Date().getFullYear()}</p>
      </footer>
    </>
  );
}

export default App;
