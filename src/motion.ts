import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

function animate() {
  gsap.from(".intro > *", {
    y: 32,
    opacity: 0,
    duration: 0.7,
    stagger: 0.08,
    ease: "power3.out",
  });
  gsap.from(".record-art", {
    scale: 0.8,
    opacity: 0,
    duration: 0.95,
    ease: "back.out(1.4)",
  });
  const hero = gsap.timeline({
    scrollTrigger: {
      trigger: "#home",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
    defaults: { ease: "none" },
  });
  hero
    .to(".bloom", { attr: { transform: "rotate(108 300 300)" } }, 0)
    .to(".vinyl", { rotation: 220, svgOrigin: "300 300" }, 0)
    .to(".orbit", { rotation: -65, svgOrigin: "300 300" }, 0)
    .to(".intro", { yPercent: 10 }, 0)
    .to(".record-art", { yPercent: 9 }, 0);
  gsap.from(".crate", {
    y: 55,
    scale: 0.93,
    duration: 0.85,
    ease: "power3.out",
    clearProps: "transform",
    scrollTrigger: {
      trigger: "#work",
      start: "top 78%",
      once: true,
      fastScrollEnd: true,
    },
  });
  gsap.to(".ribbon span", {
    xPercent: -100,
    duration: 19,
    repeat: -1,
    ease: "none",
    scrollTrigger: {
      trigger: "footer",
      toggleActions: "play pause resume pause",
    },
  });
}

export function useScrollMotion() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", animate);
    let active = true;
    const anchor = window.location.hash.slice(1);
    document.fonts.ready.then(() => {
      if (!active) return;
      ScrollTrigger.refresh();
      // Restore deep links after the fonts and scroll positions settle.
      if (
        anchor &&
        window.location.hash.slice(1) === anchor &&
        window.scrollY === 0
      )
        document
          .getElementById(anchor)
          ?.scrollIntoView({ behavior: "instant" });
    });
    return () => {
      active = false;
      media.revert();
    };
  }, []);
}
