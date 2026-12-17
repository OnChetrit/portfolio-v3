import { useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import gsap from "gsap";
import { profile, sections } from "./content";

export function Header() {
  const dialog = useRef<HTMLDialogElement>(null);
  const animation = useRef<gsap.core.Timeline | null>(null);
  function open() {
    const panel = dialog.current!;
    panel.showModal();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    animation.current = gsap
      .timeline()
      .fromTo(
        panel,
        { clipPath: "circle(0% at 95% 5%)" },
        {
          clipPath: "circle(145% at 95% 5%)",
          duration: 0.65,
          ease: "power3.inOut",
        },
      )
      .from(
        panel.querySelectorAll("nav a"),
        {
          yPercent: 65,
          opacity: 0,
          stagger: 0.075,
          duration: 0.45,
          ease: "power3.out",
        },
        0.22,
      )
      .from(
        panel.querySelector("img"),
        {
          rotation: 12,
          yPercent: 25,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
        },
        0.27,
      );
  }
  function close(target?: string) {
    const panel = dialog.current!;
    function finish() {
      panel.close();
      animation.current?.revert();
      animation.current = null;
      if (target) {
        const section = document.getElementById(target);
        section?.focus({ preventScroll: true });
        location.hash = target;
      }
    }
    const timeline = animation.current;
    if (
      !timeline ||
      timeline.progress() === 0 ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      finish();
    else
      timeline
        .eventCallback("onReverseComplete", finish)
        .timeScale(1.8)
        .reverse();
  }
  return (
    <header>
      <a href="#home" aria-label="On Chetrit home">
        <img src="./favicon.svg" width="65" alt="" />
      </a>
      <div className="actions">
        <a href="#contact">
          Get in touch <ArrowUpRight size={18} />
        </a>
        <button aria-label="Open menu" aria-haspopup="dialog" onClick={open}>
          Menu <span className="bars" />
        </button>
      </div>
      <dialog
        ref={dialog}
        aria-label="Site menu"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
      >
        <div className="menuTop">
          <span>On Chetrit</span>
          <button aria-label="Close menu" onClick={() => close()}>
            Close <X />
          </button>
        </div>
        <div className="menuBody">
          <nav>
            {sections.map((label, i) => (
              <a
                key={label}
                href={"#" + label.toLowerCase()}
                onClick={(event) => {
                  event.preventDefault();
                  close(label.toLowerCase());
                }}
              >
                <small>0{i + 1}</small>
                {label}
                <ArrowUpRight />
              </a>
            ))}
          </nav>
          <img src="./on-800.webp" alt="" />
        </div>
        <a href={"mailto:" + profile.email}>
          {profile.email} <ArrowUpRight />
        </a>
      </dialog>
    </header>
  );
}
