export type CeilingArtProps = {
  className?: string;
  glow?: boolean;
};

/* Viewed from below: a layered rectangular border ceiling with cove lighting. */
export function TrayCeiling({ className, glow = true }: CeilingArtProps) {
  return (
    <svg viewBox="0 0 400 260" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="trayGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#eaf4ff" />
          <stop offset="100%" stopColor="#c9e2ff" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#trayGlow)" />
      <rect x="18" y="18" width="364" height="224" rx="8" fill="#ffffff" />
      <rect x="18" y="18" width="364" height="224" rx="8" fill="none" stroke="#9cc4f0" strokeWidth="3" />
      {glow && <rect x="30" y="30" width="340" height="200" rx="6" fill="#fef7e8" className="anim-glow" />}
      <rect x="78" y="66" width="244" height="128" rx="6" fill="#dbeafe" stroke="#7bb8fa" strokeWidth="2" />
      <rect x="108" y="92" width="184" height="76" rx="4" fill="#f0f7ff" stroke="#b9dbff" strokeWidth="2" />
      <circle cx="200" cy="130" r="16" fill="#ffffff" stroke="#f4c860" strokeWidth="3" className="light-dot" />
      <circle cx="140" cy="130" r="4" fill="#f4c860" className="light-dot" />
      <circle cx="260" cy="130" r="4" fill="#f4c860" className="light-dot" />
    </svg>
  );
}

/* Rows of parallel beams with recessed spotlights between them. */
export function BeamCeiling({ className, glow = true }: CeilingArtProps) {
  return (
    <svg viewBox="0 0 400 260" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="400" height="260" fill="#f0f7ff" />
      {Array.from({ length: 6 }).map((_, i) => (
        <rect
          key={i}
          x={20 + i * 62}
          y="0"
          width="34"
          height="260"
          fill="#ffffff"
          stroke="#b9dbff"
          strokeWidth="2"
        />
      ))}
      {Array.from({ length: 5 }).map((_, i) => (
        <g key={i}>
          <rect x={58 + i * 62} y="108" width="20" height="44" rx="4" fill={glow ? '#fef3d7' : '#e5edf7'} className={glow ? 'anim-glow' : undefined} />
          <circle cx={68 + i * 62} cy="130" r="5" fill="#f4c860" className="light-dot" />
        </g>
      ))}
    </svg>
  );
}

/* Office grid of tiles with panel lights. */
export function GridCeiling({ className, glow = true }: CeilingArtProps) {
  return (
    <svg viewBox="0 0 400 260" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="400" height="260" fill="#f4f9ff" />
      {Array.from({ length: 6 }).map((_, r) =>
        Array.from({ length: 8 }).map((_, c) => (
          <rect
            key={`${r}-${c}`}
            x={c * 50}
            y={r * 44}
            width="50"
            height="44"
            fill="#ffffff"
            stroke="#c9dff6"
            strokeWidth="2"
          />
        ))
      )}
      <rect x="150" y="88" width="100" height="44" fill={glow ? '#fef7e0' : '#e8f0f9'} className={glow ? 'anim-glow' : undefined} />
      <rect x="150" y="88" width="100" height="44" fill="none" stroke="#f4c860" strokeWidth="2" className="light-dot" />
      <rect x="50" y="176" width="100" height="44" fill="#e8f0f9" />
      <rect x="250" y="0" width="100" height="44" fill="#e8f0f9" />
    </svg>
  );
}

/* Bedroom border cove with a central fan mount and soft night tones. */
export function BedroomCoveCeiling({ className, glow = true }: CeilingArtProps) {
  return (
    <svg viewBox="0 0 400 260" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="400" height="260" fill="#eef5fd" />
      <rect x="24" y="24" width="352" height="212" rx="10" fill="#ffffff" stroke="#9cc4f0" strokeWidth="3" />
      {glow && <rect x="36" y="36" width="328" height="188" rx="8" fill="#f2f8ff" className="anim-glow" />}
      <rect x="24" y="24" width="352" height="212" rx="10" fill="none" stroke="#ffd97a" strokeWidth="2" opacity="0.6" />
      <circle cx="200" cy="130" r="26" fill="#f0f7ff" stroke="#7bb8fa" strokeWidth="3" />
      <circle cx="200" cy="130" r="7" fill="#7bb8fa" />
      {[0, 72, 144, 216, 288].map((deg) => (
        <line
          key={deg}
          x1="200"
          y1="130"
          x2={200 + 22 * Math.cos((deg * Math.PI) / 180)}
          y2={130 + 22 * Math.sin((deg * Math.PI) / 180)}
          stroke="#7bb8fa"
          strokeWidth="3"
          strokeLinecap="round"
        />
      ))}
      {[70, 330].map((x) => (
        <circle key={x} cx={x} cy="130" r="4.5" fill="#f4c860" className="light-dot" />
      ))}
    </svg>
  );
}

/* Backlit stretch ceiling with a full soft glow panel. */
export function StretchCeiling({ className, glow = true }: CeilingArtProps) {
  return (
    <svg viewBox="0 0 400 260" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <radialGradient id="stretchGlow" cx="50%" cy="50%" r="75%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#e3f0ff" />
          <stop offset="100%" stopColor="#bcd9f8" />
        </radialGradient>
      </defs>
      <rect width="400" height="260" fill="url(#stretchGlow)" />
      <rect x="14" y="14" width="372" height="232" rx="10" fill="none" stroke="#9cc4f0" strokeWidth="3" />
      <ellipse cx="200" cy="130" rx="130" ry="82" fill="#ffffff" opacity={glow ? 0.9 : 0.5} className={glow ? 'anim-glow' : undefined} />
      <ellipse cx="200" cy="130" rx="130" ry="82" fill="none" stroke="#b9dbff" strokeWidth="2" strokeDasharray="6 8" />
    </svg>
  );
}

/* Geometric coffered squares with gold accent lines. */
export function CofferedCeiling({ className, glow = true }: CeilingArtProps) {
  return (
    <svg viewBox="0 0 400 260" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="400" height="260" fill="#f6faff" />
      {Array.from({ length: 3 }).map((_, r) =>
        Array.from({ length: 4 }).map((_, c) => (
          <g key={`${r}-${c}`}>
            <rect
              x={20 + c * 95}
              y={18 + r * 78}
              width="78"
              height="62"
              rx="4"
              fill="#ffffff"
              stroke="#9cc4f0"
              strokeWidth="2.5"
            />
            <rect
              x={30 + c * 95}
              y={28 + r * 78}
              width="58"
              height="42"
              rx="3"
              fill="none"
              stroke={glow ? '#f4c860' : '#c9dff6'}
              strokeWidth="1.5"
              className={glow ? 'light-dot' : undefined}
            />
          </g>
        ))
      )}
    </svg>
  );
}
