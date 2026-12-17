import type { PointerEvent } from "react";

const portrait = {
  src: "./on-1500.webp",
  srcSet: "./on-800.webp 800w, ./on-1500.webp 1500w",
  sizes: "(max-width:760px) 155vw, 70vw",
};

export function Portrait() {
  function moveBand(event: PointerEvent<HTMLDivElement>) {
    const element = event.currentTarget;
    const bounds = element.getBoundingClientRect();
    element.style.setProperty(
      "--band",
      ((event.clientY - bounds.top) / bounds.height) * 100 + "%",
    );
  }
  return (
    <div className="portrait" onPointerMove={moveBand}>
      <img fetchPriority="high" {...portrait} alt="On Chetrit" />
      <img className="color" {...portrait} alt="" />
    </div>
  );
}
