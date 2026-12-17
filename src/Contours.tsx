// Nested curves follow the same terrain at different elevations.
export function Contours() {
  return (
    <svg
      className="terrain"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i} fill="none" stroke="currentColor">
          <path
            transform={`translate(${-i * 46} ${-i * 32})`}
            d="M-60 810C235 725 60 564 326 492S450 248 610 154S830 80 850 -100"
          />
          <path
            transform={`translate(${i * 47} ${i * 35})`}
            d="M600 960C674 695 964 872 1010 595S1305 520 1260 255S1485 132 1510 -90"
          />
        </g>
      ))}
    </svg>
  );
}
