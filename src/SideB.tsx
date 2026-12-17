import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import "./side-b.css";

const tuning = [
  ["E", 82.41],
  ["A", 110],
  ["D", 146.83],
  ["G", 196],
  ["B", 246.94],
  ["E", 329.63],
] as const;

function Guitar() {
  const audio = useRef<AudioContext | null>(null);
  useEffect(
    () => () => {
      void audio.current?.close();
    },
    [],
  );
  function pluck(hz: number, button: HTMLButtonElement) {
    const ctx = (audio.current ??= new AudioContext());
    if (ctx.state === "suspended") void ctx.resume();
    // A short noise burst fed through a damped delay simulates a plucked string.
    const period = Math.round(ctx.sampleRate / hz + 0.5);
    const clip = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const samples = clip.getChannelData(0);
    for (let i = 0; i < period; i++) samples[i] = (Math.random() - 0.5) * 0.5;
    for (let i = period; i < samples.length; i++)
      samples[i] = 0.497 * (samples[i - period] + samples[i - period + 1]);
    const source = ctx.createBufferSource();
    source.buffer = clip;
    const envelope = ctx.createGain();
    envelope.gain.setValueAtTime(0.72, ctx.currentTime);
    envelope.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2);
    source.connect(envelope).connect(ctx.destination);
    source.start();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      button
        .querySelector("span")
        ?.animate(
          { translate: ["0", "0 -5px", "0 4px", "0 -3px", "0 2px", "0"] },
          320,
        );
  }
  return (
    <div className="instrument">
      {tuning.map(([note, hz], i) => (
        <button
          key={hz}
          aria-label={`Play ${note} string ${6 - i}`}
          onClick={(e) => pluck(hz, e.currentTarget)}
        >
          {note}
          <span style={{ height: 4 - i * 0.55 }} />
        </button>
      ))}
    </div>
  );
}

function Snooker() {
  const [shot, setShot] = useState(0);
  return (
    <button
      className="table"
      aria-label="Play a snooker shot"
      onClick={() => setShot((n) => n + 1)}
    >
      <svg
        viewBox="0 0 500 300"
        key={shot}
        className={shot ? "shot" : ""}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="red" cx=".34" cy=".26" r=".78">
            <stop stopColor="#ff9a86" />
            <stop offset=".22" stopColor="#e14436" />
            <stop offset=".7" stopColor="#861c14" />
            <stop offset="1" stopColor="#350d09" />
          </radialGradient>
          <radialGradient id="cue" cx=".32" cy=".25" r=".8">
            <stop stopColor="#fff" />
            <stop offset=".6" stopColor="#ede4cf" />
            <stop offset="1" stopColor="#807863" />
          </radialGradient>
        </defs>
        <path
          d="M108 0V300M108 95a55 55 0 0 0 0 110"
          stroke="#f5eddb99"
          fill="none"
          strokeWidth="2"
        />
        {[0, 250, 500].map((x) => (
          <g key={x}>
            <circle cx={x} cy="0" r="24" />
            <circle cx={x} cy="300" r="24" />
          </g>
        ))}
        <circle cx="250" cy="150" r="12" fill="#1d477f" />
        <circle cx="108" cy="95" r="12" fill="#1e5037" />
        <circle cx="108" cy="205" r="12" fill="#f3c448" />
        <circle cx="420" cy="150" r="12" fill="#161615" />
        <circle
          className="whiteBall"
          cx="90"
          cy="172.2"
          r="12"
          fill="url(#cue)"
        />
        <circle
          className="redBall"
          cx="340"
          cy="67.2"
          r="12"
          fill="url(#red)"
        />
      </svg>
    </button>
  );
}

function Fishing() {
  const [cast, setCast] = useState(0);
  return (
    <button
      className="lake"
      aria-label="Cast a fishing line"
      onClick={() => setCast((n) => n + 1)}
    >
      <svg viewBox="0 0 500 300" aria-hidden="true">
        <circle cx="344" cy="112" r="64" fill="#f7c677" />
        <path
          d="M0 115L104 32L204 111L246 73L335 149L429 72L500 114V170H0"
          fill="#516460"
        />
        <path d="M0 72L127 123L213 111L311 151L500 99V173H0" fill="#132f28" />
        <path d="M0 158H500V300H0Z" fill="#285451" />
        {[...Array(13)].map((_, i) => (
          <path
            key={i}
            d={`M${310 + 20 * Math.sin(i * 4)} ${164 + i * 8}h${80 - i * 4}`}
            stroke="#edc47e"
            opacity={0.85 - i * 0.06}
            strokeWidth="3"
          />
        ))}
        <g key={cast} className={cast ? "cast" : ""}>
          <ellipse
            cx="229"
            cy="233"
            rx="58"
            ry="8"
            stroke="#c3dcca"
            fill="none"
          />
          <path d="M-10 164Q141 235 229 232" fill="none" stroke="#e1e6d5" />
          <g transform="rotate(10 229 230)">
            <path d="M229 232V180" stroke="#fff5df" strokeWidth="3" />
            <ellipse cx="229" cy="220" rx="9" ry="15" fill="#f4e7c6" />
            <path d="M220 220a9 15 0 0 1 18 0Z" fill="#db5035" />
          </g>
        </g>
      </svg>
    </button>
  );
}

function Riddle() {
  const [reveal, setReveal] = useState(false);
  return (
    <div className="riddle">
      <p>
        {reveal
          ? "A vinyl record. The needle follows one continuous spiral on each side."
          : "I go around in circles, but my path is a spiral. I have two sides and a voice, yet I need a needle to sing. What am I?"}
      </p>
      <button className="button" onClick={() => setReveal(!reveal)}>
        {reveal ? "Read again" : "Reveal answer"}
      </button>
    </div>
  );
}

const tracks = [
  {
    name: "Guitar",
    caption:
      "I mostly play guitar. Tap a string to hear it in standard tuning.",
    Scene: Guitar,
  },
  {
    name: "Snooker",
    caption:
      "A straight red into the corner pocket. Tap the table to take the shot.",
    Scene: Snooker,
  },
  {
    name: "Fishing",
    caption: "A little time by the water. Tap the lake to cast a line.",
    Scene: Fishing,
  },
  {
    name: "Riddles",
    caption: "I like a good riddle. There’s a clue at the top of the page.",
    Scene: Riddle,
  },
];

export function SideB() {
  const [index, select] = useState(0);
  const { Scene, caption } = tracks[index];
  return (
    <section id="side-b" tabIndex={-1}>
      <p className="label">03 / Beyond code</p>
      <h2>
        Side <em>B.</em>
      </h2>
      <div className="tracks">
        <div className="playlist">
          {tracks.map(({ name }, i) => (
            <button
              key={name}
              aria-pressed={index === i}
              onClick={() => select(i)}
            >
              <small aria-hidden="true">0{i + 1}</small>
              {name}
              <ArrowUpRight />
            </button>
          ))}
        </div>
        <div className="sleeve">
          <div className="scene" key={index}>
            <Scene />
          </div>
          <p aria-live="polite">{caption}</p>
        </div>
      </div>
    </section>
  );
}
