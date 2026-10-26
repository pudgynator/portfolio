import { projects } from "./data/projects";

const githubUrl = "https://github.com/pudgynator";
const linkedinUrl = "https://www.linkedin.com/in/maria-dobrydnyk-b92253390/";

const shell = "mx-auto w-[min(1040px,calc(100%-clamp(2.5rem,6vw,4rem)))]";
const display = "font-serif font-[560] leading-[1.05] tracking-[-0.03em]";
const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent";
const textLink = `font-semibold text-accent-deep underline underline-offset-[0.18em] ${focusRing}`;
const navLink = `text-[0.95rem] text-muted no-underline hover:text-ink ${focusRing}`;

function App() {
  return (
    <>
      <header
        className={`${shell} sticky top-0 z-10 flex items-center justify-between gap-4 bg-bg/88 py-5 backdrop-blur-[10px]`}
      >
        <a
          className={`font-serif text-[1.2rem] font-[560] tracking-[-0.02em] no-underline ${focusRing}`}
          href="#top"
        >
          Maria Dobrydnyk
        </a>
        <nav className="flex gap-[1.15rem]" aria-label="Page">
          <a className={navLink} href="#work">
            Work
          </a>
          <a className={navLink} href="#about">
            About
          </a>
          <a className={navLink} href={githubUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a
            className={navLink}
            href={linkedinUrl}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </nav>
      </header>

      <main id="top" className={shell}>
        <section className="border-b border-line pt-[clamp(3rem,9vw,6.5rem)] pb-[clamp(3rem,7vw,5rem)]">
          <p className="mb-[0.85rem] text-[0.82rem] font-semibold tracking-[0.08em] text-accent uppercase">
            Computer science student at NUWEE
          </p>
          <p className="text-muted">
              Hello, I am Maria, a third-year computer science student at NUWEE, focusing on
              full-stack web development. The projects below are madef for practice:
              authenticated chat with its own API, state and dates in a habit
              tracker, sockets in a smaller chat, and layout work in static
              pages.
          </p>
          <div className="space-y-[0.85rem]">
            <p className="text-muted">
              The code lives on{" "}
              <a className={textLink} href={githubUrl} target="_blank" rel="noreferrer">
                GitHub
                <span aria-hidden="true"> ↗</span>
              </a>
              .
            </p>
          </div>
          <a
            className={`mt-7 inline-block rounded-full bg-accent px-[1.1rem] py-[0.7rem] text-[#f7f4ee] no-underline hover:bg-accent-deep ${focusRing}`}
            href="#work"
          >
            See the work
          </a>
        </section>

        <section
          id="work"
          className="py-[clamp(2.5rem,6vw,4.5rem)]"
          aria-labelledby="work-heading"
        >
          <div className="mb-[0.4rem] max-w-[40rem]">
            <h2
              id="work-heading"
              className={`${display} text-[clamp(2rem,4vw,2.7rem)]`}
            >
              Selected work
            </h2>
            <p className="mt-3 text-muted">
              The messaging app is one product in two repositories: the React
              client and the Express server.
            </p>
          </div>
          <ol className="divide-y divide-line border-y border-line">
            {projects.map((project) => (
              <li key={project.id}>
                <article
                  id={project.id}
                  className="grid gap-[0.85rem] py-[1.6rem] md:grid-cols-[9.5rem_1fr] md:gap-8 md:py-8"
                >
                  <div className="flex items-baseline justify-between gap-4 text-muted tabular-nums md:flex-col md:items-start md:justify-start md:gap-[0.35rem]">
                    <span className={`${display} text-[1.35rem] text-ink`}>
                      {project.index}
                    </span>
                    <span className="text-[0.82rem] tracking-[0.04em] uppercase">
                      {project.kind}
                    </span>
                  </div>
                  <div>
                    <h3
                      className={`${display} mb-[0.55rem] text-[clamp(1.7rem,3vw,2.15rem)]`}
                    >
                      {project.title}
                    </h3>
                    <p className="max-w-[42rem]">{project.summary}</p>
                    <ul className="mt-[0.9rem] space-y-[0.3rem]">
                      {project.points.map((point) => (
                        <li
                          key={point}
                          className="relative pl-4 text-muted before:absolute before:top-[0.62em] before:left-0 before:h-px before:w-[0.35rem] before:bg-accent before:content-['']"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                    <ul
                      className="mt-[1.1rem] flex flex-wrap gap-[0.4rem]"
                      aria-label="Technologies"
                    >
                      {project.stack.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-line bg-paper px-[0.55rem] py-[0.2rem] text-[0.82rem] text-ink"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-[1.1rem] flex flex-wrap gap-x-5 gap-y-[0.85rem]">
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
          className="grid gap-[0.9rem] py-[clamp(2.5rem,6vw,4.5rem)] md:grid-cols-[16rem_1fr] md:items-start md:gap-8"
          aria-labelledby="about-heading"
        >
          <h2
            id="about-heading"
            className={`${display} text-[clamp(2rem,4vw,2.7rem)]`}
          >
            About
          </h2>
          
        </section>
      </main>

      <footer
        className={`${shell} flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-line pt-5 pb-8 text-[0.92rem] text-muted`}
      >
        <p>Maria · pudgynator</p>
        <a
          className={`text-ink underline underline-offset-[0.18em] ${focusRing}`}
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
        >
          github.com/pudgynator
        </a>
      </footer>
    </>
  );
}

export default App;
