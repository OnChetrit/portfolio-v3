// A polar curve keeps the outline smooth as the petals turn.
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

export function RecordArt() {
  return (
    <svg
      className="record-art"
      viewBox="0 0 600 600"
      aria-hidden="true"
      fill="currentColor"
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
        <g className="vinyl">
          <circle cx="300" cy="300" r="200" fill="var(--ink)" />
          {Array.from({ length: 32 }, (_, i) => (
            <circle
              key={i}
              cx="300"
              cy="300"
              r={78 + i * 3.7}
              fill="none"
              stroke="var(--iris)"
              strokeOpacity={i % 7 === 0 ? 0.55 : 0.2}
              strokeWidth={i % 7 === 0 ? 1.6 : 0.8}
            />
          ))}
          <g fill="var(--iris)" opacity=".18">
            <path d="M300 300L118 228A196 196 0 0 1 195 135Z" />
            <path d="M300 300L482 372A196 196 0 0 1 405 465Z" />
          </g>
          <circle cx="300" cy="300" r="70" fill="var(--iris)" />
          <circle cx="300" cy="300" r="63" stroke="var(--ink)" fill="none" />
          <text
            x="300"
            y="280"
            textAnchor="middle"
            fontWeight="800"
            fontSize="30"
            letterSpacing="-2"
          >
            OC
          </text>
          <circle
            cx="300"
            cy="300"
            r="8"
            fill="var(--paper)"
            stroke="var(--ink)"
            strokeWidth="3"
          />
          <path
            d="M263 330H337M275 338H325"
            stroke="currentColor"
            strokeWidth="3"
          />
        </g>
      </g>
      <g className="orbit">
        <path
          d="M105 299 C-74 459 52 518 314 409 S685 131 496 159"
          stroke="var(--ink)"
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
