"use client";

import React from "react";

function HalftonePatterns({ prefix }: { prefix: string }) {
  return (
    <defs>
      <pattern id={`${prefix}a1`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(15)">
        <circle cx="3" cy="3" r="1.0" fill="var(--ia)" />
      </pattern>
      <pattern id={`${prefix}a2`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(15)">
        <circle cx="3" cy="3" r="1.8" fill="var(--ia)" />
      </pattern>
      <pattern id={`${prefix}a3`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(15)">
        <circle cx="3" cy="3" r="2.6" fill="var(--ia)" />
      </pattern>
      <pattern id={`${prefix}b1`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(75)">
        <circle cx="3" cy="3" r="1.1" fill="var(--ib)" />
      </pattern>
      <pattern id={`${prefix}b2`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(75)">
        <circle cx="3" cy="3" r="1.9" fill="var(--ib)" />
      </pattern>
      <pattern id={`${prefix}b3`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(75)">
        <circle cx="3" cy="3" r="2.7" fill="var(--ib)" />
      </pattern>
    </defs>
  );
}

export function ProjectDiagramArt({ id }: { id: "logisimulate" | "datapredict-ml" }) {
  const p = `proj-${id}`;

  if (id === "logisimulate") {
    return (
      <svg
        viewBox="0 0 400 250"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Two-ink risograph logic gate schematic, truth table, and signal timing diagram for LogiSimulate"
        preserveAspectRatio="xMidYMid slice"
      >
        <HalftonePatterns prefix={p} />
        <rect width="400" height="250" fill="var(--sheet)" />

        {/* Subtle grid */}
        <g stroke="var(--fg)" strokeOpacity="0.12" strokeWidth="1">
          {[40, 80, 120, 160, 200, 240, 280, 320, 360].map((x) => (
            <line key={`vx-${x}`} x1={x} y1="16" x2={x} y2="234" />
          ))}
          {[50, 100, 150, 200].map((y) => (
            <line key={`hy-${y}`} x1="16" y1={y} x2="384" y2={y} />
          ))}
        </g>

        {/* Blue ink pass: circuit nodes, gates, truth table */}
        <g className="la">
          <text x="72" y="28" fontFamily="var(--font-mono)" fontSize="9.5" fill="var(--ia)" letterSpacing="1.4">
            BOOLEAN NETWORK // GATE MINIMIZER
          </text>

          {/* Input wires */}
          <path d="M26 70 H92 M26 106 H92 M26 146 H134" fill="none" stroke="var(--ia)" strokeWidth="2.2" />
          <circle cx="26" cy="70" r="4" fill="var(--ia)" />
          <circle cx="26" cy="106" r="4" fill="var(--ia)" />
          <circle cx="26" cy="146" r="4" fill="var(--ia)" />
          <text x="22" y="62" fontFamily="var(--font-mono)" fontSize="9" fill="var(--ia)">A</text>
          <text x="22" y="98" fontFamily="var(--font-mono)" fontSize="9" fill="var(--ia)">B</text>
          <text x="22" y="138" fontFamily="var(--font-mono)" fontSize="9" fill="var(--ia)">C</text>

          {/* AND gate */}
          <path
            d="M92 56 H122 A32 32 0 0 1 122 120 H92 Z"
            fill={`url(#${p}a2)`}
            stroke="var(--ia)"
            strokeWidth="2.2"
          />
          <text x="102" y="92" fontFamily="var(--font-mono)" fontSize="9" fontWeight="700" fill="var(--ia)">AND</text>

          {/* Wire AND -> OR */}
          <path d="M154 88 H186 V106 H204 M134 146 H186 V134 H204" fill="none" stroke="var(--ia)" strokeWidth="2.2" />

          {/* OR gate */}
          <path
            d="M198 92 Q218 120 198 148 Q242 148 264 120 Q242 92 198 92 Z"
            fill={`url(#${p}a3)`}
            stroke="var(--ia)"
            strokeWidth="2.2"
          />
          <path d="M264 120 H366" fill="none" stroke="var(--ia)" strokeWidth="2.2" />
          <circle cx="366" cy="120" r="4.5" fill="var(--ia)" />
          <text x="352" y="110" fontFamily="var(--font-mono)" fontSize="9" fill="var(--ia)">OUT</text>

          {/* Truth table box */}
          <rect x="282" y="34" width="94" height="62" rx="6" fill="var(--sheet)" stroke="var(--ia)" strokeWidth="1.6" />
          <text x="292" y="50" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="700" fill="var(--ia)">
            A B Y
          </text>
          <line x1="282" y1="56" x2="376" y2="56" stroke="var(--ia)" strokeWidth="1" />
          <text x="292" y="69" fontFamily="var(--font-mono)" fontSize="8.5" fill="var(--ia)">0 0 0</text>
          <text x="292" y="80" fontFamily="var(--font-mono)" fontSize="8.5" fill="var(--ia)">1 1 1</text>
          <text x="334" y="69" fontFamily="var(--font-mono)" fontSize="8.5" fill="var(--ia)">0 1 0</text>
          <text x="334" y="80" fontFamily="var(--font-mono)" fontSize="8.5" fill="var(--ia)">1 0 1</text>

          {/* Waveform baseline */}
          <path
            d="M24 210 H62 V186 H110 V210 H158 V186 H206 V210 H254 V186 H302 V210 H368"
            fill="none"
            stroke="var(--ia)"
            strokeWidth="2.2"
          />
          <text x="24" y="228" fontFamily="var(--font-mono)" fontSize="8.5" fill="var(--ia)" letterSpacing="1">
            PROPAGATION DELAY · 12ns
          </text>
        </g>

        {/* Orange ink pass: overprint offset highlights & signal pulses */}
        <g className="lb">
          <circle cx="122" cy="88" r="24" fill={`url(#${p}b2)`} />
          <path
            d="M95 59 H125 A32 32 0 0 1 125 123 H95 Z"
            fill="none"
            stroke="var(--ib)"
            strokeWidth="1.8"
          />
          <path
            d="M201 95 Q221 123 201 151 Q245 151 267 123 Q245 95 201 95 Z"
            fill="none"
            stroke="var(--ib)"
            strokeWidth="1.8"
          />
          <path
            d="M24 214 H82 V190 H134 V214 H188 V190 H242 V214 H316 V190 H368"
            fill="none"
            stroke="var(--ib)"
            strokeWidth="2.2"
          />
          <rect x="285" y="37" width="94" height="62" rx="6" fill="none" stroke="var(--ib)" strokeWidth="1.4" />
          <circle cx="366" cy="120" r="9" fill="none" stroke="var(--ib)" strokeWidth="2" />
        </g>
      </svg>
    );
  }

  // DataPredict ML — two-ink regression curve, halftone cluster & matrix grid
  const scatterPts = [
    [62, 182],
    [82, 168],
    [96, 174],
    [118, 152],
    [138, 156],
    [156, 134],
    [174, 126],
    [194, 132],
    [214, 108],
    [232, 98],
    [250, 104],
    [274, 82],
    [296, 72],
    [320, 62],
    [342, 54],
  ];

  return (
    <svg
      viewBox="0 0 400 250"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Two-ink risograph scatter plot, regression curve, and matrix grid for DataPredict ML"
      preserveAspectRatio="xMidYMid slice"
    >
      <HalftonePatterns prefix={p} />
      <rect width="400" height="250" fill="var(--sheet)" />

      {/* Blue ink pass */}
      <g className="la">
        <text x="72" y="28" fontFamily="var(--font-mono)" fontSize="9.5" fill="var(--ia)" letterSpacing="1.4">
          PREDICTIVE MODEL // MATRIX ANALYTICS
        </text>

        {/* Axes */}
        <path d="M44 48 V204 H364" fill="none" stroke="var(--ia)" strokeWidth="2.2" />
        {[80, 120, 160].map((y) => (
          <line key={y} x1="44" y1={y} x2="364" y2={y} stroke="var(--ia)" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3 4" />
        ))}

        {/* Confidence band */}
        <path
          d="M48 192 C125 162 225 110 356 42 L356 76 C225 138 125 182 48 202 Z"
          fill={`url(#${p}a2)`}
        />

        {/* Scatter dots */}
        {scatterPts.map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r={idx % 3 === 0 ? 5.2 : 3.8} fill="var(--ia)" />
        ))}

        {/* Matrix block bottom-right */}
        <rect x="266" y="140" width="96" height="54" rx="6" fill="var(--sheet)" stroke="var(--ia)" strokeWidth="1.6" />
        <text x="276" y="158" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="700" fill="var(--ia)">
          [ XᵀX ]⁻¹ Xᵀy
        </text>
        <text x="276" y="174" fontFamily="var(--font-mono)" fontSize="8" fill="var(--ia)">
          0.94  0.18  0.03
        </text>
        <text x="276" y="186" fontFamily="var(--font-mono)" fontSize="8" fill="var(--ia)">
          0.18  0.89  0.12
        </text>

        <text x="44" y="226" fontFamily="var(--font-mono)" fontSize="8.5" fill="var(--ia)" letterSpacing="1">
          R² FIT · NUMPY / MATLAB
        </text>
      </g>

      {/* Orange ink pass */}
      <g className="lb">
        <circle cx="294" cy="78" r="34" fill={`url(#${p}b2)`} />
        <path
          d="M46 196 C128 168 230 118 358 52"
          fill="none"
          stroke="var(--ib)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {scatterPts
          .filter((_, i) => i % 2 === 1)
          .map(([cx, cy], idx) => (
            <circle key={idx} cx={cx + 3} cy={cy - 2} r="4.5" fill="none" stroke="var(--ib)" strokeWidth="2" />
          ))}
        <rect x="269" y="143" width="96" height="54" rx="6" fill="none" stroke="var(--ib)" strokeWidth="1.4" />
      </g>
    </svg>
  );
}

export function StepDiagram({ art, uid }: { art: "split" | "drum" | "pass"; uid: string }) {
  const p = `step-${uid}`;
  if (art === "split") {
    return (
      <svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <HalftonePatterns prefix={p} />
        <g className="la">
          <circle cx="96" cy="76" r="44" fill={`url(#${p}a2)`} stroke="var(--ia)" strokeWidth="2" />
          <rect x="40" y="128" width="64" height="5" fill="var(--ia)" />
        </g>
        <g className="lb">
          <circle cx="136" cy="76" r="44" fill={`url(#${p}b2)`} stroke="var(--ib)" strokeWidth="2" />
          <rect x="136" y="128" width="64" height="5" fill="var(--ib)" />
        </g>
        <text x="14" y="20" fontFamily="var(--font-mono)" fontSize="9" fill="var(--fg)" letterSpacing="1.2">
          SCOPE + BOUNDARIES
        </text>
      </svg>
    );
  }

  if (art === "drum") {
    const dots: React.ReactNode[] = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 12; c++) {
        dots.push(
          <circle key={`${r}-${c}`} cx={40 + c * 15} cy={46 + r * 16} r="2.2" fill="var(--ib)" />,
        );
      }
    }
    return (
      <svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <HalftonePatterns prefix={p} />
        <rect x="46" y="28" width="148" height="84" rx="42" ry="42" fill="var(--sheet)" stroke="var(--fg)" strokeWidth="2" />
        <clipPath id={`${p}c`}>
          <rect x="48" y="30" width="144" height="80" rx="40" ry="40" />
        </clipPath>
        <g className="la" clipPath={`url(#${p}c)`}>
          <g className="spin">{dots}</g>
        </g>
        <path d="M20 128 H220" stroke="var(--fg)" strokeWidth="2" />
        <path
          d="M70 118 v10 M110 118 v14 M150 118 v8 M178 118 v12"
          stroke="var(--ia)"
          strokeWidth="3"
          strokeLinecap="round"
          className="drip"
        />
        <text x="14" y="20" fontFamily="var(--font-mono)" fontSize="9" fill="var(--fg)" letterSpacing="1.2">
          SYSTEM IN MOTION
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <HalftonePatterns prefix={p} />
      <rect x="22" y="100" width="196" height="12" fill="var(--fg)" />
      <rect x="34" y="62" width="76" height="34" fill="var(--sheet)" stroke="var(--fg)" strokeWidth="1.5" transform="rotate(-3 72 79)" />
      <g className="la">
        <rect x="34" y="62" width="76" height="34" fill={`url(#${p}a2)`} transform="rotate(-3 72 79)" />
      </g>
      <rect x="128" y="62" width="76" height="34" fill="var(--sheet)" stroke="var(--fg)" strokeWidth="1.5" />
      <g className="la">
        <rect x="128" y="62" width="76" height="34" fill={`url(#${p}a2)`} />
      </g>
      <g className="lb">
        <rect x="131" y="64" width="76" height="34" fill={`url(#${p}b3)`} />
      </g>
      <path d="M114 79 h10 m-4 -4 l4 4 l-4 4" stroke="var(--fg)" strokeWidth="2" fill="none" />
      <text x="14" y="20" fontFamily="var(--font-mono)" fontSize="9" fill="var(--fg)" letterSpacing="1.2">
        TEST → MEASURE → ADJUST
      </text>
    </svg>
  );
}

function buildHalftoneSphere(cx: number, cy: number, radius: number) {
  const dots: Array<{ cx: string; cy: string; r: string }> = [];
  for (let row = -2; row < 36; row++) {
    for (let col = -2; col < 32; col++) {
      const x = col * 14 + (row % 2 ? 7 : 0);
      const y = row * 14;
      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > radius) continue;
      const z = Math.sqrt(1 - (dist / radius) ** 2);
      const light = Math.max(0, ((-dx * 0.5 - dy * 0.7) / radius) * 0.6 + z * 0.55);
      const r = 14 * 0.56 * Math.sqrt(Math.min(1, Math.max(0.04, 1 - light)));
      if (r >= 0.5) {
        dots.push({ cx: x.toFixed(1), cy: y.toFixed(1), r: r.toFixed(2) });
      }
    }
  }
  return dots;
}

const ORANGE_SPHERE = buildHalftoneSphere(420 * 0.5, 476 * 0.42, 420 * 0.36);
const BLUE_SPHERE = buildHalftoneSphere(420 * 0.46, 476 * 0.4, 420 * 0.36);

export function StudioHalftoneSlab() {
  return (
    <svg viewBox="0 0 420 476" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g className="gb" fill="var(--orange)" transform="translate(16 10) rotate(75 210 238)">
        {ORANGE_SPHERE.map((d, idx) => (
          <circle key={idx} cx={d.cx} cy={d.cy} r={d.r} />
        ))}
      </g>
      <g className="gb" fill="var(--blue)" transform="translate(0 0) rotate(15 210 238)">
        {BLUE_SPHERE.map((d, idx) => (
          <circle key={idx} cx={d.cx} cy={d.cy} r={d.r} />
        ))}
      </g>
      <rect x="14" y="442" width={420 * 0.3} height="8" fill="var(--blue)" />
      <rect x="17" y="445" width={420 * 0.3} height="8" fill="var(--orange)" style={{ mixBlendMode: "multiply" }} />
    </svg>
  );
}
