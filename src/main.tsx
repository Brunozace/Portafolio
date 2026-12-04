import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FileDown,
  Menu,
  X,
  Globe2,
  Layers3,
  Workflow,
  GitBranch,
  Mail,
  Code2,
  BriefcaseBusiness,
  BookOpen,
  Search,
  Sparkles,
  FileText,
  Network,
  Waypoints,
} from "lucide-react";
import { projects, type Project } from "./projects";
import "./style.css";

const portrait = import.meta.glob<string>("./perfillinkdn.jpg", {
  eager: true,
  import: "default",
  query: "?url",
})["./perfillinkdn.jpg"];

const github = "https://github.com/Brunozace";
const email = "brunosanchezacevedo@gmail.com";
const resumes = [
  {
    href: "./resumes/Bruno_Sanchez_AI_Technical_Implementation.pdf",
    label: "Technical résumé",
  },
  {
    href: "./resumes/Bruno_Sanchez_Operations_Customer_Success.pdf",
    label: "Operations résumé",
  },
];
const links = ["Work", "Experience", "About", "Contact"];
function Header({ hash }: { hash: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);
  return (
    <header>
      <div className="wrap navrow">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <b>
            BS<span>.</span>
          </b>
          <i />
          Bruno Sánchez
        </a>
        <nav
          className={open ? "opened" : ""}
          id="main-nav"
          aria-label="Main navigation"
        >
          {links.map((s) => (
            <a
              key={s}
              href={"#" + s.toLowerCase()}
              aria-current={hash === s.toLowerCase() ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {s}
            </a>
          ))}
          <a className="git" href={github}>
            <GitBranch size={15} /> GitHub <ArrowUpRight size={14} />
          </a>
        </nav>
        <button
          className="hamb"
          ref={toggle}
          aria-controls="main-nav"
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
function Art({ id }: { id: string }) {
  if (id === "mern-estate")
    return (
      <div className="art estate" aria-hidden="true">
        <img loading="lazy" src="./images/estate-home.webp" alt="" />
      </div>
    );
  if (id === "dearwork")
    return (
      <div className="art book">
        <img
          loading="lazy"
          src="./images/book.webp"
          alt="Dearwork sample ebook cover"
        />
      </div>
    );
  const job = id === "job-search";
  const nodes = job
    ? [
        [Search, "Apify"],
        [Sparkles, "OpenAI"],
        [FileText, "Docs"],
      ]
    : [
        [Code2, "Shell"],
        [Waypoints, "Gateway"],
        [Layers3, "Services"],
      ];
  return (
    <div
      className={"art graph " + (job ? "automation" : "platform")}
      aria-hidden="true"
    >
      <div className="diagram">
        {nodes.map(([Icon, label], i) => {
          const Glyph = Icon as typeof Search;
          return (
            <div key={i} className="node">
              <span>
                <Glyph size={26} />
              </span>
              <b>{String(label)}</b>
            </div>
          );
        })}
      </div>
    </div>
  );
}
function Card({ p, i }: { p: Project; i: number }) {
  return (
    <a className="card group" href={"#project/" + p.id}>
      <Art id={p.id} />
      <div className="cardcopy">
        <span className="category">
          {String(i + 1).padStart(2, "0")} / {p.category}
        </span>
        <h3>
          {p.title}
          <ArrowUpRight size={19} />
        </h3>
        <p>{p.description}</p>
        <div className="tags">
          {p.stack.slice(0, 3).map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </div>
    </a>
  );
}
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <i />
      {children}
    </div>
  );
}
function Home() {
  return (
    <>
      <section className="hero" id="home">
        <div className="wrap hero-inner">
          <div className="headline">
            <div className="available">
              <i />
              Open to remote opportunities
            </div>
            <p className="intro-name">BRUNO SÁNCHEZ ACEVEDO</p>
            <h1>
              Useful software.
              <br />
              <em>Smarter workflows.</em>
            </h1>
            <p className="lead">
              I connect software engineering with practical business needs,
              building applications and AI workflows that make work easier.
            </p>
            <div className="actions">
              <a className="btn primary" href="#work">
                Explore my work <ArrowDown size={17} />
              </a>
              {resumes.map((r) => (
                <a
                  key={r.href}
                  className="btn secondary"
                  href={r.href}
                  download
                >
                  <FileDown size={17} />
                  {r.label}
                </a>
              ))}
            </div>
          </div>
          <div className="heroart" aria-hidden="true">
            <div className="gridfield" />
            <img src="./images/systems-knot.webp" fetchPriority="high" alt="" />
            <i className="plus p1">+</i>
            <i className="plus p2">+</i>
            <i className="plus p3">+</i>
            <i className="plus p4">+</i>
          </div>
        </div>
        <div className="wrap metarow">
          <div>
            <Code2 />
            Software Engineering
          </div>
          <div>
            <Workflow />
            AI Automation
          </div>
          <div>
            <BriefcaseBusiness />
            Business Operations
          </div>
          <div>
            <Globe2 />
            English / Español
          </div>
        </div>
      </section>
      <section className="work section wrap" id="work">
        <Eyebrow>Project portfolio</Eyebrow>
        <div className="sectionhead">
          <h2>
            Selected work<span>.</span>
          </h2>
          <span className="count">04 projects</span>
        </div>
        <div className="cards">
          {projects.map((p, i) => (
            <Card key={p.id} p={p} i={i} />
          ))}
        </div>
      </section>
      <section className="lightband">
        <div className="wrap section">
          <Eyebrow>Capabilities</Eyebrow>
          <h2>
            What I bring<span>.</span>
          </h2>
          <div className="two">
            <article>
              <BriefcaseBusiness />
              <h3>Business operations</h3>
              <p>
                Supplier coordination, order registration and team supervision
                shape how I approach handoffs and repetitive work.
              </p>
            </article>
            <article>
              <Network />
              <h3>Technical delivery</h3>
              <p>
                I connect interfaces, APIs and data stores, then design
                workflows that people can review, maintain and use.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section id="experience" className="section wrap">
        <Eyebrow>Work history</Eyebrow>
        <h2>
          Experience<span>.</span>
        </h2>
        {[
          [
            "Apr 2022 – Oct 2024",
            "Operations Supervisor / Property Maintenance",
            "Prestige Property Management and Maintenance",
            "Coordinated inventory pickups and supervised team members on property maintenance jobs.",
          ],
          [
            "Jan 2020 – Jan 2021",
            "Data Entry & Marketing",
            "Campo Verde",
            "Registered tax and order information and coordinated with suppliers.",
          ],
        ].map(([d, r, c, t]) => (
          <article className="timeline" key={c}>
            <span>{d}</span>
            <div>
              <h3>{r}</h3>
              <strong>{c}</strong>
              <p>{t}</p>
            </div>
          </article>
        ))}
      </section>
      <section id="about" className="lightband">
        <div className="section wrap about">
          <div>
            {portrait && (
              <img
                className="about-portrait"
                src={portrait}
                alt="Bruno Sánchez Acevedo"
                width="144"
                height="144"
                loading="lazy"
              />
            )}
            <Eyebrow>Background</Eyebrow>
            <h2>
              About Bruno<span>.</span>
            </h2>
            <p>
              I’m based in the Concepción Region of Chile. I speak native
              Spanish and fluent English. My approach starts with the people
              doing the work, the decisions they make and the tools they use
              every day.
            </p>
          </div>
          <article>
            <BookOpen />
            <h3>Centennial College</h3>
            <p>Toronto, Canada</p>
            <p>
              <b>Software Engineering Technology studies</b>
              <br />
              2024–2026
            </p>
            <p>
              <b>Software Engineering Technician — Ontario College Diploma</b>
              <br />
              2022–2024
            </p>
          </article>
        </div>
      </section>
      <section className="contact" id="contact">
        <div className="wrap section">
          <Eyebrow>Contact</Eyebrow>
          <h2>
            Let’s work together<span>.</span>
          </h2>
          <p>
            I’m open to remote software, automation and operations
            opportunities.
          </p>
          <div className="actions">
            <a className="btn primary" href={"mailto:" + email}>
              <Mail size={17} />
              Email Bruno
            </a>
            <a className="btn secondary" href={github}>
              GitHub <ArrowUpRight size={17} />
            </a>
            <a
              className="btn secondary"
              href="https://www.linkedin.com/in/bruno-s%C3%A1nchez-acevedo-39980224b/?locale=en"
            >
              LinkedIn <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
function Detail({ p }: { p: Project }) {
  return (
    <div className="detail wrap section">
      <a className="back" href="#work">
        <ArrowLeft size={17} />
        Selected work
      </a>
      <Eyebrow>{p.category}</Eyebrow>
      <h1>
        {p.title}
        <em>.</em>
      </h1>
      <p className="summary">{p.description}</p>
      <div className="tags">
        {p.stack.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      <div className="detailgrid">
        <div>
          {[
            ["Context and problem", p.context],
            ["My contribution", p.role],
            ["Technical challenge", p.challenge],
            ["Outcome", p.result],
            ["Known limitations", p.limits],
          ].map(([h, t]) => (
            <section key={h}>
              <h2>{h}</h2>
              <p>{t}</p>
            </section>
          ))}
        </div>
        <aside>
          <h3>Architecture</h3>
          <ol>
            {p.flow.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          {p.repo && (
            <a className="back" href={p.repo}>
              Source repository <ArrowUpRight size={15} />
            </a>
          )}
          {p.docs && (
            <a className="back" href={p.docs}>
              Project documentation <ArrowUpRight size={15} />
            </a>
          )}
        </aside>
      </div>
      {p.images && (
        <div className="gallery">
          {p.images.map(([file, caption]) => (
            <figure key={file}>
              <a href={"./images/" + file + ".webp"}>
                <img
                  src={"./images/" + file + ".webp"}
                  loading="lazy"
                  alt={caption}
                />
              </a>
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
      <a
        className="back"
        href={
          "#project/" + projects[(projects.indexOf(p) + 1) % projects.length].id
        }
      >
        Next case study <ArrowRight size={17} />
      </a>
    </div>
  );
}
function App() {
  const [hash, setHash] = useState(location.hash.slice(1));
  useEffect(() => {
    const update = () => setHash(location.hash.slice(1));
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const project = projects.find((p) => "project/" + p.id === hash);
  useEffect(() => {
    document.title = project
      ? project.title + " | Bruno Sánchez Acevedo"
      : "Bruno Sánchez Acevedo | Software & Automation";
    if (project) {
      window.scrollTo(0, 0);
      document
        .querySelector<HTMLElement>("main")
        ?.focus({ preventScroll: true });
    } else if (hash) {
      document.getElementById(hash)?.scrollIntoView();
    }
  }, [hash, project]);
  return (
    <>
      <a
        className="skip"
        href="#content"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("content")?.focus();
        }}
      >
        Skip to content
      </a>
      <Header hash={hash} />
      <main id="content" tabIndex={-1}>
        {project ? <Detail p={project} /> : <Home />}
      </main>
      <footer>
        <div className="wrap flex justify-between items-center gap-4">
          <b>
            BS<span>.</span>
          </b>
          <span>Bruno Sánchez Acevedo</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
