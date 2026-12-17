import { projects } from "./content";

function Wayfare() {
  return (
    <>
      <rect width="500" height="500" fill="#fae2b0" />
      <circle cx="335" cy="239" r="123" fill="#ec5b2b" />
      <path
        d="M0 233L56 242L174 158L266 250L295 232L395 285L500 215V500H0Z"
        fill="#729583"
      />
      <path
        d="M0 292L143 249L224 294L349 234L420 176L500 241V500H0Z"
        fill="#2e605b"
      />
      <path d="M0 213L122 286L218 306L332 292L500 247V500H0Z" fill="#153936" />
      <path d="M0 360L211 297L308 298L500 331V500H0Z" fill="#bd692d" />
      <path d="M0 395L205 336L221 333L500 358V500H0Z" fill="#d98e3e" />
      <path
        d="M254 297C432 321 182 327 261 344S494 374 346 412Q202 448 264 500H72C75 430 408 407 301 378S143 341 232 326S311 307 254 297"
        fill="#ffedcb"
      />
      <text
        x="25"
        y="132"
        fontFamily="Instrument Serif,serif"
        fontStyle="italic"
        fontSize="130"
        letterSpacing="-5"
        fill="#102e29"
      >
        Wayfare
      </text>
    </>
  );
}
function Snippet() {
  return (
    <>
      <rect width="500" height="500" fill="#373eaf" />
      <g fill="none" stroke="#a2e6f0" strokeWidth="3">
        {Array.from({ length: 21 }, (_, i) => (
          <path
            key={i}
            transform={`translate(${i * 10} ${-i * 4})`}
            d="M118 235L-22 357L118 479M165 235L305 357L165 479"
          />
        ))}
      </g>
      <g fill="#fff6e4" fontSize="83" fontWeight="800" letterSpacing="-6">
        <text x="20" y="110">
          Snippet
        </text>
        <text x="20" y="180">
          Studio
        </text>
      </g>
    </>
  );
}
function Looper() {
  return (
    <>
      <rect width="500" height="500" fill="#e15330" />
      <g fill="none" stroke="#281c19" strokeWidth="6">
        {Array.from({ length: 23 }, (_, i) => (
          <ellipse
            key={i}
            cx="250"
            cy="300"
            rx="230"
            ry="66"
            transform={`rotate(${i * 3 - 33} 250 300)`}
          />
        ))}
      </g>
      <text
        x="19"
        y="124"
        fontSize="103"
        fontWeight="800"
        letterSpacing="-8"
        fill="#251e19"
      >
        Looper
      </text>
    </>
  );
}

const artwork: Record<string, typeof Wayfare> = {
  wayfare: Wayfare,
  "snippet-studio": Snippet,
  looper: Looper,
};
export function Cover({ index }: { index: number }) {
  const project = projects[index];
  const Art = artwork[project.image];
  return (
    <svg viewBox="0 0 500 500" aria-hidden="true">
      <Art />
      <g
        fill={index === 1 ? "#fff6e4" : "#171d1a"}
        fontSize="13"
        fontFamily="monospace"
        letterSpacing="1"
      >
        <text x="25" y="32">
          ON CHETRIT / 0{index + 1}
        </text>
        <text x="474" y="32" textAnchor="end">
          {project.category.toUpperCase()}
        </text>
      </g>
    </svg>
  );
}
