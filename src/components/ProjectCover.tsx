import { useId } from "react";
import type { Project } from "@/data/projects";
import portrait from "@/assets/pawan-profile.png";
import "./ProjectCover.css";

type DrawingProps = { prefix: string };

// Project illustrations use the same 620 x 450 canvas. The paths stay static as
// the reader scrolls, including the denser dot and line drawings.
const range = (count: number) => Array.from({ length: count }, (_, i) => i);
const point = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;

const globeMesh = range(57).map((row) => {
  const latitude = (row - 28) * Math.PI / 58;
  const radius = 160 * Math.cos(latitude);
  const y = 160 * Math.sin(latitude);
  return range(Math.round(radius * 0.38)).map((i, _, rowPoints) => {
    const longitude = Math.PI * (i / rowPoints.length - 0.5);
    return `M${point(radius * Math.sin(longitude), y * 0.94 + radius * 0.34 * Math.cos(longitude))}h.1`;
  }).join("");
}).join("");

const CommunityGlobe = ({ prefix }: DrawingProps) => (
  <g>
    <defs>
      <radialGradient id={`${prefix}-planet`} cx=".24" cy=".16" r=".88">
        <stop stopColor="#5068fa" />
        <stop offset=".42" stopColor="#182d9c" />
        <stop offset=".78" stopColor="#091141" />
        <stop offset="1" stopColor="#070b1d" />
      </radialGradient>
      <linearGradient id={`${prefix}-mesh`} x2=".3" y2="1">
        <stop stopColor="#e1edff" />
        <stop offset=".65" stopColor="#678aff" />
        <stop offset="1" stopColor="#283592" />
      </linearGradient>
      <circle id={`${prefix}-peer`} r="5" fill="#fff" stroke="#7f9cff" strokeWidth="2" />
    </defs>
    <g transform="translate(313 225)">
      <g fill="none" stroke="#a6baff" opacity=".35">
        <ellipse rx="272" ry="79" transform="rotate(-26)" />
        <ellipse rx="243" ry="110" transform="rotate(28)" strokeDasharray="3 6" />
        <circle r="193" opacity=".5" />
      </g>
      <circle r="166" fill="#334dff" opacity=".52" filter={`url(#${prefix}-bloom)`} />
      <circle r="161" fill={`url(#${prefix}-planet)`} stroke={`url(#${prefix}-edge)`} strokeWidth="2" />
      <path d={globeMesh} transform="rotate(-23)" fill="none" stroke={`url(#${prefix}-mesh)`} strokeWidth="2" strokeLinecap="round" />
      <g fill="none" stroke={`url(#${prefix}-edge)`} strokeWidth="1.6">
        <path d="M-244 119A272 79 -26 0 0 244 -119" />
        <path d="M-180 -127C-132 -185 126 -68 223 105" />
        <path d="M-134 15Q-78 -164 59 -96Q178 -69 112 75Q-75 60 -134 15Z" />
        <path d="M-134 15Q-36 -51 112 75M59 -96Q-38 -63 -40 114Q38 147 112 75" />
      </g>
      {[[59,-96],[-134,15],[112,75],[-40,114],[223,105],[-180,-127]].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <circle r="14" fill="#6e92ff" fillOpacity=".26" stroke="#93aaff" strokeOpacity=".55" />
          <use href={`#${prefix}-peer`} />
        </g>
      ))}
    </g>
  </g>
);

const Prescription = ({ prefix }: DrawingProps) => (
  <g>
    <g transform="translate(308 199) rotate(-14) skewX(10)">
      {range(29).map(i => (
        <path key={i} transform={`translate(${-i} ${i * 1.85})`}
          d="M-50 -132H50V-50H132V50H50V132H-50V50H-132V-50H-50Z"
          stroke={`url(#${prefix}-edge)`} strokeLinejoin="round" strokeWidth={i === 0 ? 3 : 1}
          fill={i === 0 ? `url(#${prefix}-glass)` : "none"} opacity={i === 0 ? 1 : .52} />
      ))}
    </g>
    <path id={`${prefix}-pulse`} d="M-8 235H184L201 213 219 260 236 235H259L281 169 316 297 348 210 372 235H628"
      fill="none" stroke="#f1f6ff" strokeWidth="3" strokeLinejoin="round" />
    <use href={`#${prefix}-pulse`} filter={`url(#${prefix}-bloom)`} strokeWidth="14" />
  </g>
);

const CropLeaf = ({ prefix }: DrawingProps) => (
  <g transform="translate(310 228) rotate(33)">
    <path d="M0 138Q-181 42 0 -183Q181 42 0 138" fill={`url(#${prefix}-glass)`} stroke={`url(#${prefix}-edge)`} strokeWidth="2" />
    {[-1, 1].map(side => (
      <g key={side} transform={`scale(${side} 1)`}>
        {range(44).map(i => {
          // End each vein on the quadratic curve defining the leaf edge.
          const t = (i + 1) / 45;
          const width = 362 * t * (1 - t);
          const y = 138 * (1 - t) ** 2 + 84 * t * (1 - t) - 183 * t ** 2;
          const rise = width * (.4 + .5 * t);
          return <path key={i} d={`M0 ${y + rise}Q${width * .7} ${y + rise * .5} ${width} ${y}`}
            fill="none" stroke="#a9ffe3" strokeOpacity={i % 5 ? .43 : .96} strokeWidth={i % 5 ? 1 : 2} />;
        })}
      </g>
    ))}
    <path d="M-14 194Q0 154 0 122V-166" stroke="#bdffed" fill="none" strokeWidth="3" />
  </g>
);

const Buildings = ({ prefix }: DrawingProps) => (
  <g strokeLinejoin="round" transform="translate(10 -23)">
    {[[300,68,199],[200,153,164],[400,189,136],[300,249,90]].map(([x, y, height]) => (
      <g key={y} transform={`translate(${x} ${y})`} stroke={`url(#${prefix}-edge)`}>
        <path d="M-94 46L0 0 94 46 0 92Z" fill={`url(#${prefix}-glass)`} />
        <path d={`M0 92L-94 46v${height}l94 46Z`} fill="#1a2e9a" />
        <path d={`M0 92L94 46v${height}l-94 46Z`} fill="#090e32" />
        {range(17).map(i => (
          <path key={i} d={`M${(i - 8) * 11} ${92 - Math.abs(i - 8) * 5.38}v${height}`} stroke="#a7c5ff" opacity=".38" />
        ))}
      </g>
    ))}
  </g>
);

const Terrain = ({ prefix }: DrawingProps) => (
  <g transform="translate(310 243) rotate(-10)" fill="none" stroke={`url(#${prefix}-edge)`} strokeLinecap="round">
    {range(64).map(row => (
      <path key={row} strokeWidth="2.7" strokeDasharray=".1 7" d={range(108).map(i => {
        const x = (i - 54) / 17;
        const y = (row - 32) / 13;
        const z = 149 * Math.exp(-.52 * ((x - .65) ** 2 + y ** 2))
          + 77 * Math.exp(-((x + 1.4) ** 2 + (y + .56) ** 2))
          + 11 * Math.cos(x * 3 + y) * Math.sin(y * 3 - x);
        return (i ? "L" : "M") + point(x * 103 + y * 34, y * 62 - z + 32);
      }).join("")} />
    ))}
  </g>
);

const SoundWave = ({ prefix }: DrawingProps) => (
  <g fill="none" stroke={`url(#${prefix}-edge)`} transform="translate(0 34) scale(1 .85)">
    {range(54).map(i => (
      <path key={i} strokeWidth="1.6" opacity={.38 + i * .011}
        d={`M-20 222C105 ${190 - i} 154 ${475 - i * 8} 283 ${215 + i}
          S414 ${-97 + i * 12} 483 ${127 + i * 2}S571 229 644 228`} />
    ))}
  </g>
);

const Workspaces = ({ prefix }: DrawingProps) => (
  <g transform="translate(310 136)" stroke={`url(#${prefix}-edge)`}>
    {[2, 1, 0].map(i => (
      <g key={i} transform={`translate(0 ${i * 86}) scale(1 .54) rotate(45)`}>
        <rect x="-143" y="-143" width="286" height="286" rx="14" strokeWidth="2" fill={`url(#${prefix}-glass)`} />
        <path d="M-143 -89H143M-61 -89V143M-61 19H143" fill="none" strokeWidth="2" />
        <path d="M-118 -116H-78" strokeWidth="6" strokeLinecap="round" />
      </g>
    ))}
  </g>
);

const ILLUSTRATIONS = {
  devlinkhub: { Drawing: CommunityGlobe, alt: "A network of connected points around a blue globe." },
  medisync: { Drawing: Prescription, alt: "A pulse tracing a line across a layered medical cross." },
  fasalsathii: { Drawing: CropLeaf, alt: "A close study of the branching veins of a leaf." },
  "sa-enterprises": { Drawing: Buildings, alt: "Architectural illustration of a group of blue buildings." },
  "drone-video-to-3d": { Drawing: Terrain, alt: "Illustration of 3D points forming a landscape." },
  "music-player": { Drawing: SoundWave, alt: "A ribbon of overlapping sound waves." },
  "devlinkhub-event-portal": { Drawing: Workspaces, alt: "Separate workspace layouts arranged in layers." },
};

export default function ProjectCover({ id }: { id: Project["id"] }) {
  const prefix = useId();
  if (id === "vaitra") {
    return (
      <a className="story-cover story-screenshot" href="/vaitra.png" target="_blank" rel="noopener noreferrer">
        <img src="/vaitra.png" alt="Vaitra registration screen with hospital and department selectors and a form to request a token." />
        <span>Open full screenshot ↗</span>
      </a>
    );
  }

  if (id === "personal-portfolio") {
    return (
      <div className="story-cover story-portrait" role="img" aria-label="Pawan’s portrait layered between his first name and surname.">
        <b>PAWAN</b>
        <img src={portrait} alt="" />
        <b>KUSHWAHA</b>
      </div>
    );
  }

  const { Drawing, alt } = ILLUSTRATIONS[id];
  return (
    <figure className={`story-cover cover-${id}`}>
      <svg viewBox="0 0 620 450" role="img" aria-label={alt}>
        <defs>
          <pattern id={`${prefix}-dots`} width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="1" fill="#b6c5ff" opacity=".24" />
          </pattern>
          <linearGradient id={`${prefix}-edge`} x2=".8" y2="1">
            <stop stopColor="#f8faff" />
            <stop offset=".46" stopColor="#a7c5ff" />
            <stop offset="1" stopColor="#4e68ff" />
          </linearGradient>
          <linearGradient id={`${prefix}-glass`} x2=".6" y2="1">
            <stop stopColor="#bcd9ff" />
            <stop offset=".53" stopColor="#4261ff" stopOpacity=".9" />
            <stop offset="1" stopColor="#102384" stopOpacity=".85" />
          </linearGradient>
          <filter id={`${prefix}-bloom`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="21" />
          </filter>
        </defs>
        <rect width="620" height="450" fill={`url(#${prefix}-dots)`} />
        <Drawing prefix={prefix} />
      </svg>
    </figure>
  );
}
