// A polar curve keeps the portrait mask smooth as the petals turn.
const bloom =
  Array.from({ length: 720 }, (_, i) => {
    const t = (i * Math.PI) / 360;
    const radius = 242 + 19 * Math.cos(10 * t);
    return (
      (i ? "L" : "M") +
      (300 + radius * Math.cos(t)).toFixed(2) +
      " " +
      (300 + radius * Math.sin(t)).toFixed(2)
    );
  }).join("") + "Z";

export function Portrait() {
  return (
    <svg
      className="portrait"
      viewBox="0 0 600 600"
      role="img"
      aria-label="On Chetrit"
    >
      <defs>
        <linearGradient id="sunset" x1="20%" y1="0%" x2="70%" y2="95%">
          <stop stopColor="#ffaf69" />
          <stop offset=".44" stopColor="#ff785c" />
          <stop offset="1" stopColor="#a086ff" />
        </linearGradient>
        <clipPath id="flower">
          <path className="bloom" transform="rotate(0 300 300)" d={bloom} />
        </clipPath>
        <path
          id="spark"
          d="M0 -35 Q3 -3 28 0 Q3 3 0 35 Q-3 3 -28 0 Q-3 -3 0 -35Z"
        />
      </defs>
      <g clipPath="url(#flower)">
        <rect width="600" height="600" fill="url(#sunset)" />
        <image href="./on-1500.webp" width="660" height="560" x="-30" y="71" />
      </g>
      <g className="orbit">
        <path
          d="M105 299 C-74 459 52 518 314 409 S685 131 496 159"
          stroke="currentColor"
          fill="none"
          strokeWidth="2"
        />
        <use href="#spark" x="524" y="269" />
        <use href="#spark" x="73" y="455" />
      </g>
      <use href="#spark" x="108" y="81" />
      <use href="#spark" transform="translate(146 54) scale(.4)" />
    </svg>
  );
}
