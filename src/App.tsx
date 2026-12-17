import { useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, Copy, Check } from "lucide-react";
import { profile, projects, sections } from "./content";
import { SideB } from "./SideB";
import { Header } from "./Menu";
import { RecordArt } from "./RecordArt";
import { useScrollMotion } from "./motion";

function Hero() {
  return (
    <section id="home" tabIndex={-1}>
      <Header />
      <div className="hero">
        <div className="intro">
          <p className="label">{profile.role}</p>
          <h1>
            On <em>Chetrit.</em>
          </h1>
          <p className="summary">
            I build interfaces for planning trips, writing code and making
            music.
          </p>
          <div className="heroLinks">
            <a className="button" href="#work" aria-label="Scroll to explore">
              Explore my work <ArrowDown size={19} />
            </a>
            <a href="#side-b">
              Side B <ArrowDown size={18} />
            </a>
          </div>
        </div>
        <RecordArt />
      </div>
    </section>
  );
}
function Work() {
  return (
    <section id="work" tabIndex={-1}>
      <p className="label">01 / Projects</p>
      <h2>
        Things I’ve <em>built.</em>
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
          <div className="details">
            <h3>{project.name}</h3>
            <p>{project.summary}</p>
            <ul>
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="actions">
              <a className="button" href={project.live}>
                Try it <ArrowUpRight size={18} />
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
const year = new Date().getFullYear();
function Footer() {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("Copied!");
    } catch {
      setStatus(profile.email);
    }
  }
  return (
    <footer id="contact" tabIndex={-1}>
      <div className="panel">
        <div className="invitation">
          <a href={"mailto:" + profile.email}>
            {profile.email} <ArrowUpRight size={17} />
          </a>
          <button
            className="copy"
            aria-label="Copy email address"
            onClick={copy}
          >
            {status === "Copied!" ? <Check size={17} /> : <Copy size={17} />}
          </button>
          <span role="status">{status}</span>
          <h2>
            What should we
            <br />
            <em>build next?</em>
          </h2>
        </div>
        <div className="columns">
          <nav aria-label="Footer">
            <small>Explore</small>
            {sections.slice(0, -1).map((label) => (
              <a key={label} href={"#" + label.toLowerCase().replace(" ", "-")}>
                {label}
              </a>
            ))}
          </nav>
          <nav aria-label="Connect">
            <small>Connect</small>
            <a href={profile.github}>GitHub</a>
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={"mailto:" + profile.email}>Email</a>
          </nav>
        </div>
        <div className="ribbon" aria-hidden="true">
          {Array.from({ length: 4 }, (_, i) => (
            <span key={i}>React ✳ TypeScript ✳ CSS ✳ Next.js ✳ GSAP ✳ </span>
          ))}
        </div>

        <a className="button" href={"mailto:" + profile.email}>
          Start a conversation <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="credits">
        © {year} On Chetrit
        <a href="#home" aria-label="Back to top">
          Back to top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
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
        <section id="about" tabIndex={-1}>
          <p className="label">02 / About me</p>
          <h2>
            My favorite part?
            <br />
            <em>The tiny details.</em>
          </h2>
          <p className="bio">
            A map that keeps your route in view. A code preview that changes
            with every keystroke. A beat that stays in time when you bring in a
            new track. Those are the moments I love working on as a frontend
            developer.
          </p>
        </section>
        <SideB />
      </main>
      <Footer />
    </>
  );
}
export default App;
