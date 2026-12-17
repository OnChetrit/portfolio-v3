import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function intro() {
  const sequence = gsap.timeline({
    defaults: { ease: "power2.inOut", duration: 0.65 },
    scrollTrigger: {
      trigger: "#home",
      invalidateOnRefresh: true,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
    },
  });
  sequence
    .to(".role, .scroll, header", { y: -28, autoAlpha: 0, duration: 0.26 }, 0)
    .to("h1", { scale: 1.35, opacity: 0, yPercent: -60, duration: 0.45 }, 0)
    .to(".hero", { backgroundColor: "#171815" }, 0)
    .to(
      ".terrain",
      { color: "#343530", scale: 1.6, rotation: 15, duration: 1 },
      0,
    )
    .to(
      ".portrait",
      { "--halo": 0, backgroundColor: "#888981", duration: 0.45 },
      0,
    )
    .fromTo(
      ".portrait",
      { clipPath: "inset(-40% -30% -40% -30%)" },
      {
        clipPath: "inset(0% 14% 0% 14%)",
        scale: () => (window.innerWidth < 760 ? 0.42 : 0.66),
        y: () =>
          (document.querySelector(".portrait")!.clientHeight -
            document.querySelector(".hero")!.clientHeight) /
          2,
        duration: 0.72,
      },
      0,
    )
    .to(".track", { opacity: 1, duration: 0.28 }, 0.27)
    .fromTo(
      ".track div:first-child",
      { x: "15vw" },
      { x: "-18vw", duration: 1, ease: "none" },
      0,
    )
    .fromTo(
      ".track div:last-child",
      { x: "-15vw" },
      { x: "18vw", duration: 1, ease: "none" },
      0,
    )
    .set(".signature", { opacity: 1 }, 0.42)
    .to(".signature path", { strokeDashoffset: 0, duration: 0.55 }, 0.42);
}

function work() {
  for (const heading of ["#work h2", "#about h2"]) {
    gsap.from(heading, {
      "--cover": 1,
      y: 65,
      scrollTrigger: {
        trigger: heading,
        start: "top 98%",
        end: "top 60%",
        scrub: true,
      },
    });
  }
  gsap.utils.toArray<HTMLElement>("article").forEach((card, index) => {
    const image = card.querySelector(".preview");
    const direction = index % 2 === 0 ? 1 : -1;
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: card,
        start: "top 94%",
        end: "top 42%",
        scrub: true,
      },
    });
    timeline
      .from(
        image,
        {
          clipPath: "inset(25% 18% 25% 18% round 36px)",
          rotation: direction * 5,
          y: 65,
          duration: 1,
        },
        0,
      )
      .from(
        card.querySelectorAll("h3,p,ul,.actions"),
        { x: direction * 48, y: 32, opacity: 0, stagger: 0.09, duration: 0.6 },
        0.05,
      );
    gsap.fromTo(
      card.querySelector("img"),
      { yPercent: 8 },
      {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: card,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  });
}

function closing() {
  gsap.from("#about", {
    backgroundColor: "#171815",
    scrollTrigger: {
      trigger: "#about",
      start: "top bottom",
      end: "top 70%",
      scrub: true,
    },
  });
  gsap.from("#about p span", {
    color: "#b6b7ae",
    stagger: 0.1,
    duration: 0.5,
    scrollTrigger: {
      trigger: "#about p:last-child",
      start: "top 85%",
      end: "clamp(bottom 65%)",
      scrub: true,
    },
  });
  gsap
    .timeline({
      scrollTrigger: {
        trigger: "footer",
        start: "top bottom",
        end: "max",
        scrub: true,
      },
    })
    .from("footer h2", { xPercent: -20, y: 70, opacity: 0, duration: 1 }, 0)
    .from("footer h2 svg", { rotation: -135, scale: 0.2, duration: 1 }, 0)
    .from(
      ".links a",
      { y: 24, opacity: 0, stagger: 0.07, duration: 0.35 },
      0.38,
    );
}

export function useScrollMotion() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      intro();
      work();
      closing();
    });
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
