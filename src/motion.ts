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
  // Only the trigger depends on scroll. Once visible, a project settles
  // into place even when the reader pauses or reverses direction.
  gsap.utils.toArray<HTMLElement>("article").forEach((card) => {
    const preview = card.querySelector(".preview")!;
    const details = card.querySelector(".details")!;
    gsap
      .timeline({
        defaults: {
          ease: "power3.out",
          duration: 0.7,
          clearProps: "transform",
        },
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          once: true,
          fastScrollEnd: true,
        },
      })
      .from(preview, { y: 48, scale: 0.96 }, 0)
      .from(
        preview.querySelector("img"),
        { yPercent: 8, scale: 1.06, duration: 0.9 },
        0,
      )
      .from(details, { y: 32 }, 0.075);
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
    document.fonts.ready.then(() => {
      if (active) ScrollTrigger.refresh();
    });
    return () => {
      active = false;
      media.revert();
    };
  }, []);
}
