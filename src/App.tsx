import { useScrollMotion } from "./motion";
import { Portrait } from "./Portrait";
import { useRef } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Menu,
  X,
  CodeXml,
} from "lucide-react";
import { profile, projects } from "./content";
import { Contours } from "./Contours";

const sections = ["Home", "Work", "About", "Contact"];
function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  return (
    <header>
      <a href="#home" aria-label="On Chetrit home">
        <img src="./favicon.svg" alt="" width="62" />
      </a>
      <nav aria-label="Main">
        {sections.slice(0, 3).map((label) => (
          <a key={label} href={"#" + label.toLowerCase()}>
            {label}
          </a>
        ))}
      </nav>
      <div className="actions">
        <a className="button" href="#contact">
          Let's talk <ArrowUpRight size={19} />
        </a>
        <button
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
        >
          <Menu />
        </button>
      </div>
      <dialog ref={menu} aria-label="Site menu">
        <button aria-label="Close menu" onClick={() => menu.current?.close()}>
          <X />
        </button>
        {sections.map((label) => (
          <a
            key={label}
            href={"#" + label.toLowerCase()}
            onClick={() => menu.current?.close()}
          >
            {label}
            <ArrowUpRight />
          </a>
        ))}
      </dialog>
    </header>
  );
}

function Hero() {
  return (
    <section id="home">
      <div className="hero">
        <Contours />
        <Header />
        <h1>On Chetrit</h1>
        <div className="track" aria-hidden="true">
          <div>{"Frontend developer / ".repeat(5)}</div>
          <div>{"On Chetrit / ".repeat(8)}</div>
        </div>
        <Portrait />
        <svg className="signature" aria-hidden="true" viewBox="0 0 400 300">
          <path
            pathLength="1"
            d="M154 82 Q83 127 36 164 Q33 172 126 202 M279 14 Q196 131 138 287 Q174 222 205 181 M265 97 Q320 113 368 140 Q327 167 251 201 M56 239 Q199 207 342 223"
          />
        </svg>
        <div className="role">
          <CodeXml size={36} strokeWidth={2.5} />
          <p>{profile.role}</p>
        </div>
        <a className="scroll" href="#work">
          Scroll to explore{" "}
          <span>
            <ArrowDown />
          </span>
        </a>
      </div>
    </section>
  );
}
function Work() {
  return (
    <section id="work">
      <p className="label">01 / Portfolio</p>
      <h2>
        Selected work<sup>({projects.length})</sup>
      </h2>
      {projects.map((project) => (
        <article key={project.repo}>
          <a
            className="preview"
            href={project.live}
            aria-label={"Open " + project.name}
          >
            <img
              loading="lazy"
              src={`./${project.image}.webp`}
              alt={project.name + " interface"}
            />
          </a>
          <div>
            <h3>{project.name}</h3>
            <p>{project.summary}</p>
            <ul>
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="actions">
              <a className="button" href={project.live}>
                Live demo <ArrowUpRight size={18} />
              </a>
              <a href={profile.github + "/" + project.repo}>
                Source <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
function App() {
  useScrollMotion();
  return (
    <>
      <a className="skip" href="#work">
        Skip to projects
      </a>
      <main>
        <Hero />
        <Work />
        <section id="about">
          <p className="label">02 / About me</p>
          <h2>Hi, I’m On.</h2>
          <p>
            {"I’m a frontend developer with a soft spot for CSS. I like building tools you can see and hear as you use them, from a map that tracks a trip to an audio mixer that keeps every loop in time."
              .split(" ")
              .map((word, i) => (
                <span key={i}>{word} </span>
              ))}
          </p>
        </section>
      </main>
      <footer id="contact">
        <p className="label">03 / Contact</p>
        <h2>
          <a href={"mailto:" + profile.email}>
            Let's talk <ArrowUpRight />
          </a>
        </h2>
        <div className="links">
          <a href={"mailto:" + profile.email}>{profile.email}</a>
          <a href={profile.github}>
            GitHub <ArrowUpRight />
          </a>
          <a href={profile.linkedin}>
            LinkedIn <ArrowUpRight />
          </a>
          <a href="#home" aria-label="Back to top">
            <ArrowUp />
          </a>
        </div>
      </footer>
    </>
  );
}
export default App;
