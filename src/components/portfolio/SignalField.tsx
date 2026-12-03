import { SignalControls } from "./SignalControls";

// Sample the surface of a torus knot, then project it onto a flat coordinate
// plane. Depth buckets keep the far side soft without a filter or render loop.
const dots = ["", "", "", ""];
for (let ring = 0; ring < 140; ring++) {
  const t = ring * Math.PI * 2 / 140;
  const radius = 114 + 48 * Math.cos(3 * t);
  for (let side = 0; side < 14; side++) {
    const angle = side * Math.PI * 2 / 14;
    const tube = 33 * Math.cos(angle);
    const x = (radius + tube) * Math.cos(2 * t);
    const y = (radius + tube) * Math.sin(2 * t);
    const z = 89 * Math.sin(3 * t) + 33 * Math.sin(angle);
    const tilt = y * .78 - z * .62;
    const depth = y * .62 + z * .78;
    const perspective = 430 / (430 - depth);
    const u = 288 + (x * .94 + tilt * .34) * perspective;
    const v = 245 + (-x * .34 + tilt * .94) * perspective;
    const bucket = Math.min(3, Math.max(0, Math.floor((depth + 174) / 87)));
    dots[bucket] += `M${u.toFixed(1)} ${v.toFixed(1)}h.01`;
  }
}

export function SignalField() {
  return (
    <SignalControls>
      <svg className="signal-scene" viewBox="0 0 576 490" aria-hidden="true">
        <defs>
          <g id="signal-samples" fill="none" strokeLinecap="round">
            {dots.map((path, index) => (
              <path key={index} d={path} stroke="currentColor" strokeWidth={1.4 + index * .65} opacity={.28 + index * .22} />
            ))}
          </g>
        </defs>
        <g className="signal-grid" fill="none" stroke="currentColor">
          <circle cx="288" cy="245" r="217" />
          <circle cx="288" cy="245" r="172" strokeDasharray="1 7" />
          <path d="M288 15v460M51 245h474M114 88l348 314M462 88 114 402" strokeDasharray="3 6" />
          <path d="M61 54V34h20m414 0h20v20m0 382v20h-20m-414 0H61v-20" />
        </g>
        <g className="signal-attitude">
          <g className="signal-drift">
            <use href="#signal-samples" className="signal-echo" />
            <use href="#signal-samples" className="signal-ink" />
          </g>
        </g>
      </svg>
    </SignalControls>
  );
}
