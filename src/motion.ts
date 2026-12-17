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
  gsap.from(".portrait", {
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
    .to(".orbit", { rotation: -65, svgOrigin: "300 300" }, 0)
    .to(".intro", { yPercent: 10 }, 0)
    .to(".portrait", { yPercent: 9 }, 0);
  gsap.utils.toArray<HTMLElement>("article").forEach((card, i) => {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: card,
        start: "top 96%",
        end: "top 46%",
        scrub: true,
      },
    });
    timeline
      .from(
        card.querySelector(".preview"),
        {
          rotation: i % 2 ? 7 : -7,
          scale: 0.7,
          transformOrigin: i % 2 ? "100% 100%" : "0 100%",
          duration: 1,
        },
        0,
      )
      .from(
        card.querySelectorAll("h3,p,li,.actions"),
        { y: 40, opacity: 0, duration: 0.52, stagger: 0.06 },
        0.04,
      );
  });
  gsap.from(".bio span", {
    color: "#af8d85",
    duration: 1,
    stagger: 0.12,
    scrollTrigger: {
      trigger: ".bio",
      start: "top 88%",
      end: "clamp(bottom 64%)",
      scrub: true,
    },
  });
  gsap.from(".endPortrait", {
    scale: 0.68,
    transformOrigin: "center bottom",
    scrollTrigger: {
      trigger: "footer",
      start: "top 90%",
      end: "max",
      scrub: true,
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
    document.fonts.ready.then(() => {
      if (active) ScrollTrigger.refresh();
    });
    return () => {
      active = false;
      media.revert();
    };
  }, []);
}
