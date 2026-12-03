import type { ReactNode } from "react";
import { SignalControls } from "./SignalControls";

type Point = [x: number, y: number, height: number];

function project([x, y, height]: Point) {
  return `${Math.round(450 + .9 * x - .96 * y)},${Math.round(475 + .5 * x + .43 * y - height)}`;
}

function outline(points: Point[]) {
  return points.map(project).join(" ");
}

function corners(size: number, height: number): Point[] {
  return [[-size, -size, height], [size, -size, height], [size, size, height], [-size, size, height]];
}

function Plate({ size, height, thickness, className }: {
  size: number;
  height: number;
  thickness: number;
  className: string;
}) {
  const top = corners(size, height);
  const lower = corners(size, height - thickness);
  return (
    <g className={className}>
      <polygon className="etch-side" points={outline([top[1], top[2], lower[2], lower[1]])} />
      <polygon className="etch-side etch-shadow" points={outline([top[2], top[3], lower[3], lower[2]])} />
      <polygon className="etch-face" points={outline(top)} />
    </g>
  );
}

// Leads fan outward in the plane of the substrate. Round endpoints are
// vias, the connections between layers of a circuit board.
const traces = Array.from({ length: 13 }, (_, index) => {
  const pin = -160 + index * 27;
  const reach = 228 + (index % 4) * 12;
  const jog = Math.round((index - 6) * 5);
  return {
    right: outline([[132, pin, 0], [181, pin, 0], [198, pin + jog, 0], [reach, pin + jog, 0]]),
    left: outline([[pin, 132, 0], [pin, 177, 0], [pin + jog, 196, 0], [pin + jog, reach, 0]]),
    via: [project([reach, pin + jog, 0]), project([pin + jog, reach, 0])],
    contact: [
      outline([[164, pin, 133], [195, pin, 133], [202, pin, 122], [214, pin, 122]]),
      outline([[pin, 164, 133], [pin, 195, 133], [pin, 202, 122], [pin, 214, 122]]),
    ],
  };
});

const registration = corners(130, 294).map(([x, y]) => outline([[x, y, 289], [x, y, 158], [x, y, 34]]));

export function SignalField({ children }: { children: ReactNode }) {
  return (
    <SignalControls artwork={
      <svg className="signal-scene" viewBox="0 0 900 804" aria-hidden="true">
        <defs>
          <pattern id="print-dot" width="4.6" height="4.6" patternUnits="userSpaceOnUse" patternTransform="rotate(27)">
            <circle cx="1.6" cy="1.6" r="1.34" className="ink-stipple" />
          </pattern>
          <pattern id="print-dot-strong" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
            <circle cx="1.85" cy="1.85" r="1.65" className="ink-stipple" />
          </pattern>
          <pattern id="print-line" width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(39)">
            <path d="M0 0h4.5" className="ink-hatch" strokeWidth="1.65" />
          </pattern>
          <pattern id="overprint-dot" width="5.4" height="5.4" patternUnits="userSpaceOnUse" patternTransform="rotate(-21)">
            <circle cx="1.6" cy="1.6" r="1.5" className="ink-overprint" />
          </pattern>
          <g id="signal-etching" strokeLinejoin="round">
            <Plate size={222} height={0} thickness={26} className="etch-board" />
            {traces.map(({ left, right, via }, index) => (
              <g key={index} className="etch-trace">
                <polyline points={left} /><polyline points={right} />
                {via.map((point) => {
                  const [cx, cy] = point.split(",");
                  return <circle cx={cx} cy={cy} r="4" key={point} />;
                })}
              </g>
            ))}
            <polygon className="etch-outline" points={outline(corners(151, 0))} />
            <g className="etch-guide">{registration.map((points) => <polyline key={points} points={points} />)}</g>
            <Plate size={182} height={133} thickness={29} className="etch-package" />
            {traces.flatMap(({ contact }) => contact.map((points) => <polyline className="etch-contact" key={points} points={points} />))}
            <polygon className="etch-outline" points={outline(corners(157, 134))} />
            <polygon className="etch-outline" points={outline(corners(125, 134))} />
            <Plate size={146} height={289} thickness={30} className="etch-die" />
            <polygon className="etch-inlay" points={outline(corners(112, 291))} />
            <polygon className="etch-outline" points={outline(corners(100, 291))} />
            <g transform="matrix(.9 .5 -.96 .43 450 184)">
              <text className="etch-monogram" x="-81" y="22">SM</text>
              <path className="etch-rule" d="M-77 40H77M-77 46H32" />
              <text className="etch-edition" x="-76" y="70">SIGNAL STUDY / 03</text>
            </g>
          </g>
        </defs>
        <g className="signal-registration">
          <path d="M131 203h37m-18-18v37M766 110h35m-17.5-18v36M746 721h36m-18-18v36M164 691h29m-14.5-15v30" />
          <circle cx="150" cy="203" r="11" /><circle cx="784" cy="110" r="11" /><circle cx="764" cy="721" r="11" />
        </g>
        <use href="#signal-etching" className="signal-bleed" />
        <use href="#signal-etching" className="signal-ink" />
        <g className="signal-loupe-image">
          <rect width="900" height="804" className="signal-loupe-paper" />
          <g className="signal-magnified">
            <use href="#signal-etching" className="signal-bleed" />
            <use href="#signal-etching" className="signal-ink" />
          </g>
        </g>
      </svg>
    }>
      {children}
    </SignalControls>
  );
}
