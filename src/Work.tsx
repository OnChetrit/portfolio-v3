import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, X } from "lucide-react";
import { projects, profile } from "./content";
import { Cover } from "./Cover";
import "./work.css";

export function Work() {
  const [active, setActive] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const start = useRef<number | null>(null);
  const project = projects[active];
  const count = projects.length;
  function step(by: number) {
    setActive((current) => (current + by + count) % count);
  }
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      tabIndex={-1}
      onKeyDown={(e) => {
        if (modal.current?.open) return;
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          step(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className="workHead">
        <h2 id="work-heading">
          Side <em>A.</em>
        </h2>
        <p className="label">Selected work</p>
        <div className="controls">
          <button aria-label="Previous project" onClick={() => step(-1)}>
            <ArrowLeft />
          </button>
          <span>
            0{active + 1} / 0{count}
          </span>
          <button aria-label="Next project" onClick={() => step(1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
      <div
        className="crate"
        onTouchStart={(e) => {
          start.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (start.current === null) return;
          const distance = e.changedTouches[0].clientX - start.current;
          if (Math.abs(distance) > 45) step(distance < 0 ? 1 : -1);
          start.current = null;
        }}
      >
        {projects.map((item, i) => {
          const position =
            i === active
              ? "current"
              : i === (active + 1) % count
                ? "next"
                : "previous";
          return (
            <button
              key={item.repo}
              className={"cover " + position}
              aria-label={
                active === i ? "Preview " + item.name : "Select " + item.name
              }
              onClick={() =>
                active === i ? modal.current?.showModal() : setActive(i)
              }
            >
              <Cover index={i} />
              {i === active && (
                <span>
                  <Expand size={16} /> Preview
                </span>
              )}
            </button>
          );
        })}
      </div>
      <article aria-live="polite" aria-atomic="true">
        <div key={project.repo} className="liner">
          <div>
            <h3>{project.name}</h3>
            <p>{project.stack.join(" · ")}</p>
          </div>
          <p>{project.summary}</p>
        </div>
        <div className="actions">
          <a className="button" href={project.live}>
            Live demo <ArrowUpRight size={18} />
          </a>
          <a href={profile.github + "/" + project.repo}>
            Source <ArrowUpRight size={18} />
          </a>
        </div>
      </article>
      <dialog
        ref={modal}
        aria-label={project.name + " preview"}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="lightbox">
          <div>
            <h3>{project.name}</h3>
            <button
              onClick={() => modal.current?.close()}
              aria-label="Close preview"
            >
              <X />
            </button>
          </div>
          <img
            src={"./" + project.image + ".webp"}
            alt={project.name + " interface"}
            loading="lazy"
          />
          <a href={project.live}>
            Open live demo <ArrowUpRight size={18} />
          </a>
        </div>
      </dialog>
    </section>
  );
}
