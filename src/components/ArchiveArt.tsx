import { useId } from 'react';
import type { ArchiveImage, Motif } from '../data/types';
import { scribble } from '../lib/draw';

/**
 * Archive image frame. Shows the real black-and-white photograph when `image.src` is set,
 * otherwise a hand-drawn monochrome illustration marked as a placeholder.
 */
export function ArchiveFrame({
  image,
  className = '',
  showTag = true,
}: {
  image: ArchiveImage;
  className?: string;
  showTag?: boolean;
}) {
  return (
    <figure className={`archive relative overflow-hidden bg-ink ${className}`}>
      {image.src ? (
        <img src={image.src} alt={image.alt} className="h-full w-full object-cover grayscale contrast-110" loading="lazy" />
      ) : (
        <MotifArt motif={image.motif} label={image.alt} />
      )}
      <div className="archive-grain pointer-events-none absolute inset-0" aria-hidden="true" />
      {!image.src && showTag && (
        <span className="absolute bottom-2 left-2 bg-ivory/90 px-2 py-0.5 font-sans text-[11px] tracking-wide text-ink">
          Illustrated placeholder
        </span>
      )}
    </figure>
  );
}

export function MotifArt({ motif, label }: { motif: Motif; label?: string }) {
  const uid = useId().replace(/:/g, '');
  const Art = { dance: Dance, letters: Letters, cups: Cups, rings: Rings }[motif];
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-label={label}>
      <defs>
        <radialGradient id={`v${uid}`} cx="50%" cy="45%" r="75%">
          <stop offset="55%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.65" />
        </radialGradient>
        <filter id={`b${uid}`}>
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id={`s${uid}`}>
          <feGaussianBlur stdDeviation="1.2" />
        </filter>
      </defs>
      <Art uid={uid} />
      <rect width="400" height="500" fill={`url(#v${uid})`} />
    </svg>
  );
}

type P = { uid: string };

function Dance({ uid }: P) {
  const lights = Array.from({ length: 14 }, (_, i) => [20 + i * 28, 40 + Math.sin(i * 0.9) * 18] as const);
  return (
    <g>
      <rect width="400" height="500" fill="#3a3633" />
      <rect y="330" width="400" height="170" fill="#55504a" />
      <path d="M0 330 L400 330" stroke="#6d665e" strokeWidth="2" />
      {[...Array(9)].map((_, i) => (
        <path key={i} d={`M${-80 + i * 70} 500 L${120 + i * 22} 330`} stroke="#4a4540" strokeWidth="1.5" />
      ))}
      <path d="M0 40 Q200 95 400 30" stroke="#28241f" strokeWidth="1.5" fill="none" />
      {lights.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y + 10} r="14" fill="#e9e1d3" opacity="0.18" filter={`url(#b${uid})`} />
          <circle cx={x} cy={y + 10} r="3.4" fill="#f1ebe0" />
        </g>
      ))}
      <ellipse cx="205" cy="440" rx="120" ry="16" fill="#1d1a17" opacity="0.5" filter={`url(#b${uid})`} />
      {/* him */}
      <g fill="#1b1815">
        <circle cx="168" cy="168" r="22" />
        <path d="M150 185 Q132 205 138 270 L140 330 L150 432 L166 432 L172 340 L180 340 L186 432 L202 432 L200 330 L204 260 Q206 205 188 186 Z" />
        <path d="M188 205 Q224 196 246 214 L242 224 Q220 212 194 222 Z" />
        <path d="M152 206 Q130 240 160 262 L166 252 Q148 236 162 214 Z" />
      </g>
      {/* her */}
      <g fill="#ece5d8">
        <path d="M236 150 q22 -6 28 18 q4 24 -16 30 q-22 2 -24 -20 q-2 -22 12 -28Z" />
        <path d="M232 160 q-8 26 4 44 q-14 -6 -14 -26 q0 -14 10 -18Z" fill="#2a2622" />
        <path d="M232 205 Q222 230 228 262 Q196 330 186 420 Q240 440 306 422 Q290 330 262 262 Q270 230 262 205 Z" />
        <path d="M230 214 Q212 206 196 214 L200 224 Q214 218 232 226 Z" />
        <path d="M200 432 l8 0 l2 10 l-8 0Z M262 430 l8 0 l2 12 l-8 0Z" fill="#cfc6b6" />
      </g>
      <path d="M186 420 Q240 440 306 422" stroke="#cfc6b6" strokeWidth="2" fill="none" />
      <g opacity="0.35" stroke="#d9d0c0" strokeWidth="1" fill="none">
        <path d="M188 330 Q200 400 230 430" />
        <path d="M250 300 Q262 380 288 424" />
      </g>
    </g>
  );
}

function Letters({ uid }: P) {
  const lines = (x: number, y: number, n: number, w: number, seed: number, size = 6) =>
    Array.from({ length: n }, (_, i) => (
      <path key={i} d={scribble(x, y + i * size * 3.1, w - (i % 3) * 12, seed + i * 17, size)} stroke="#2c2824" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    ));
  return (
    <g>
      <rect width="400" height="500" fill="#6c6660" />
      <g transform="rotate(-8 200 250)">
        <rect x="40" y="40" width="280" height="360" fill="#d8d0c2" />
        {lines(62, 92, 14, 230, 11)}
      </g>
      <g transform="rotate(7 220 330)">
        <rect x="70" y="250" width="290" height="180" fill="#bfb6a6" filter={`url(#s${uid})`} opacity="0.6" />
        <rect x="64" y="244" width="290" height="180" fill="#e6dfd2" />
        <path d="M64 244 L209 330 L354 244" stroke="#a59c8c" strokeWidth="1.5" fill="none" />
        <rect x="290" y="262" width="46" height="56" fill="#cdc4b4" stroke="#e6dfd2" strokeWidth="4" strokeDasharray="3 2" />
        <rect x="296" y="268" width="34" height="44" fill="#8d857a" />
        <circle cx="285" cy="300" r="24" stroke="#3a3530" strokeWidth="1.3" fill="none" opacity="0.7" />
        <circle cx="285" cy="300" r="18" stroke="#3a3530" strokeWidth="0.8" fill="none" opacity="0.6" />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M300 ${290 + i * 7} q12 -5 24 0 t24 0`} stroke="#3a3530" strokeWidth="1" fill="none" opacity="0.6" />
        ))}
        {lines(110, 360, 3, 150, 77, 7)}
      </g>
      <g transform="rotate(-3 120 460)">
        <rect x="-10" y="420" width="230" height="120" fill="#cfc7b8" />
        <path d="M-10 420 L105 480 L220 420" stroke="#9b9283" strokeWidth="1.2" fill="none" />
      </g>
    </g>
  );
}

function Cups({ uid }: P) {
  const cup = (cx: number, cy: number, rot: number) => (
    <g transform={`rotate(${rot} ${cx} ${cy})`}>
      <ellipse cx={cx + 8} cy={cy + 10} rx="78" ry="78" fill="#151210" opacity="0.45" filter={`url(#b${uid})`} />
      <circle cx={cx} cy={cy} r="76" fill="#e8e1d5" />
      <circle cx={cx} cy={cy} r="64" fill="none" stroke="#cbc2b2" strokeWidth="1.5" />
      <path d={`M${cx + 44} ${cy - 10} q34 0 34 18 q0 18 -34 16`} stroke="#ded6c8" strokeWidth="9" fill="none" />
      <circle cx={cx} cy={cy} r="46" fill="#f2ece2" />
      <circle cx={cx} cy={cy} r="38" fill="#2a2420" />
      <ellipse cx={cx - 10} cy={cy - 12} rx="14" ry="6" fill="#6d625a" opacity="0.6" />
    </g>
  );
  return (
    <g>
      <rect width="400" height="500" fill="#4f4943" />
      {[...Array(16)].map((_, i) => (
        <path key={i} d={`M0 ${i * 34 + 8} C120 ${i * 34 - 6} 260 ${i * 34 + 22} 400 ${i * 34 + 4}`} stroke="#463f39" strokeWidth={i % 3 ? 1 : 2.5} fill="none" />
      ))}
      <circle cx="200" cy="250" r="150" fill="none" stroke="#e5ddd0" strokeWidth="1" opacity="0.25" strokeDasharray="2 5" />
      {cup(132, 186, -14)}
      {cup(262, 330, 160)}
      <rect x="40" y="380" width="70" height="44" fill="#d7cfc1" transform="rotate(-18 75 402)" />
      <path d="M52 396 l40 -12 M56 408 l30 -9" stroke="#5a534b" strokeWidth="1.2" transform="rotate(-18 75 402)" />
    </g>
  );
}

function Rings({ uid }: P) {
  return (
    <g>
      <rect width="400" height="500" fill="#2f2b28" />
      <rect width="400" height="500" fill="#4a4540" opacity="0.5" filter={`url(#b${uid})`} />
      {/* hand one — fingers from top-left */}
      <g transform="rotate(28 200 250)">
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x={70 + i * 50} y={-40 + (i === 1 || i === 2 ? -14 : 0)} width="44" height="290" rx="22" fill={['#a39b90', '#b1a99d', '#aaa296', '#978f84'][i]} />
            <path d={`M${78 + i * 50} ${150 + (i % 2) * 8} q14 6 28 0 M${80 + i * 50} ${70} q12 5 24 0`} stroke="#6f685f" strokeWidth="1.4" fill="none" />
          </g>
        ))}
        <rect x="116" y="176" width="52" height="15" rx="5" fill="#ddd6ca" />
        <rect x="116" y="179" width="52" height="4" fill="#f6f1e8" />
      </g>
      {/* hand two — fingers from bottom-right, interlaced */}
      <g transform="rotate(28 200 250)">
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x={95 + i * 50} y={250 - (i === 1 ? 10 : 0)} width="42" height="300" rx="21" fill={['#7a7369', '#857d72', '#8c8478', '#71695f'][i]} />
            <path d={`M${103 + i * 50} ${330} q13 6 26 0`} stroke="#514a42" strokeWidth="1.4" fill="none" />
          </g>
        ))}
        <rect x="143" y="286" width="48" height="14" rx="5" fill="#cfc7b9" />
        <rect x="143" y="289" width="48" height="4" fill="#efe9de" />
      </g>
      <path d="M0 470 Q200 430 400 480" stroke="#1c1916" strokeWidth="40" opacity="0.4" fill="none" filter={`url(#b${uid})`} />
    </g>
  );
}

/** Black-and-white vintage photo of a wedding couple (used in the hero collage). */
export function WeddingPhoto() {
  return (
    <svg viewBox="0 0 300 380" className="h-full w-full" aria-hidden="true">
      <rect width="300" height="380" fill="#efe9de" />
      <rect x="18" y="18" width="264" height="300" fill="#4b4641" />
      <rect x="18" y="18" width="264" height="300" fill="#6a645d" opacity="0.4" />
      <path d="M18 250 L282 230 L282 318 L18 318Z" fill="#3b3733" />
      <g fill="#ece6da">
        <path d="M168 92 q22 -4 26 18 q2 20 -18 24 q-18 0 -20 -18 q-2 -18 12 -24Z" />
        <path d="M150 96 Q120 160 112 318 L262 318 Q236 170 196 120 Q196 96 168 92Z" opacity="0.92" />
        <path d="M162 140 Q150 200 140 318 L230 318 Q214 200 194 140Z" />
      </g>
      <g fill="#1d1a17">
        <circle cx="114" cy="112" r="19" />
        <path d="M94 130 Q78 150 80 220 L82 318 L148 318 L150 220 Q152 150 134 130Z" />
      </g>
      <path d="M114 132 l0 28" stroke="#ece6da" strokeWidth="5" />
      <path d="M196 170 q-20 18 -10 36" stroke="#cfc6b6" strokeWidth="6" fill="none" />
      <circle cx="186" cy="204" r="9" fill="#dcd4c6" />
      <path d={scribble(40, 352, 150, 5, 6)} stroke="#4b4641" strokeWidth="1.2" fill="none" />
    </svg>
  );
}
