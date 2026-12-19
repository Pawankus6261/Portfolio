import type { ReactNode } from "react";

// Editorial illustrations, separate from the project previews below each service.
const series = (count: number) => Array.from({ length: count }, (_, i) => i);

function Frame({ width, height, radius = 18, children }: {
  width: number;
  height: number;
  radius?: number;
  children?: ReactNode;
}) {
  return (
    <g>
      <rect width={width} height={height} rx={radius} y="7" fill="#121a43" stroke="#5260cd" />
      <rect width={width} height={height} rx={radius} fill="url(#svc-surface)" stroke="url(#svc-edge)" strokeWidth="2" />
      {children}
    </g>
  );
}

function Screen({ children }: { children: ReactNode }) {
  return (
    <Frame width={420} height={284}>
      <path d="M0 38H420" stroke="#abb8ff" strokeOpacity=".24" />
      {[20, 34, 48].map(x => <circle key={x} cx={x} cy="19" r="3.5" fill="#a3b3ff" />)}
      <rect x="130" y="12" width="160" height="14" rx="7" fill="#090d26" stroke="#465286" />
      {children}
    </Frame>
  );
}

function Ribbon() {
  return (
    <g fill="none" stroke="url(#svc-light)" strokeWidth="1.25">
      {series(38).map(i => (
        <path key={i} d={`M-20 ${73 + i * 3}C112 ${260 - i * 4} 180 ${-100 + i * 3} 265 ${92 + i}S398 ${154 - i * 4} 462 ${15 + i * 2}`} />
      ))}
    </g>
  );
}

function Phone({ children }: { children: ReactNode }) {
  return (
    <Frame width={178} height={350} radius={32}>
      <rect x="63" y="11" width="52" height="11" rx="6" fill="#040614" />
      <path d="M61 337H117" stroke="#c5cefb" strokeWidth="3" strokeLinecap="round" />
      {children}
    </Frame>
  );
}

function Website() {
  return (
    <>
      <g transform="translate(64 111) skewY(-8)">
        <Screen>
          <rect x="14" y="52" width="392" height="174" rx="8" fill="url(#svc-blue)" />
          <g transform="translate(14 52)" clipPath="url(#svc-banner)">
            <Ribbon />
          </g>
          <path d="M22 248H142M22 261H98M180 248H247" stroke="#97acf7" strokeWidth="5" strokeLinecap="round" />
        </Screen>
      </g>
      <g transform="translate(424 141) skewY(-8) scale(.83)">
        <Phone>
          <rect x="10" y="35" width="158" height="180" rx="11" fill="url(#svc-blue)" />
          <g transform="translate(10 35)" clipPath="url(#svc-mobile)">
            <g transform="translate(-127 8)"><Ribbon /></g>
          </g>
          <path d="M21 241H129M21 256H97" stroke="#bbc9ff" strokeWidth="6" strokeLinecap="round" />
          <rect x="18" y="280" width="142" height="28" rx="14" fill="#627aff" />
        </Phone>
      </g>
      <g transform="translate(121 313) skewY(-8)">
        <Frame width={105} height={72} radius={15}>
          <path d="M36 23 21 36 36 49M69 23 84 36 69 49M58 16 46 56" stroke="#edf1ff" strokeWidth="5" fill="none" />
        </Frame>
      </g>
    </>
  );
}

function AppScreens() {
  return (
    <g transform="translate(127 98) skewY(-10)">
      <Phone>
        <circle cx="43" cy="61" r="18" fill="url(#svc-blue)" />
        <path d="M75 54H142M75 68H117" stroke="#99abff" strokeWidth="5" strokeLinecap="round" />
        {series(4).map(i => (
          <g key={i} transform={`translate(18 ${98 + i * 57})`}>
            <rect width="40" height="40" rx="10" fill="url(#svc-blue)" />
            <path d="M54 12H132M54 26H105" stroke="#7285da" strokeWidth="5" strokeLinecap="round" />
          </g>
        ))}
      </Phone>
      <g transform="translate(201 33)">
        <Phone>
          <rect x="15" y="49" width="148" height="148" rx="16" fill="url(#svc-blue)" />
          <g transform="translate(89 123) scale(.56)"><Rosette /></g>
          <path d="M25 231H153" stroke="#727fb7" strokeWidth="3" />
          <path d="M25 231H74" stroke="#fafaff" strokeWidth="3" />
          <circle cx="74" cy="231" r="5" fill="#fff" />
          <circle cx="89" cy="279" r="25" fill="#dde3ff" />
          <path d="M83 267 101 279 83 291Z" fill="#161d45" />
          <path d="M46 270 32 279 46 288ZM132 270 146 279 132 288Z" fill="#a2b1ff" />
        </Phone>
      </g>
    </g>
  );
}

function Platform() {
  return (
    <g transform="translate(73 113) skewY(-8)">
      <Screen>
        <path d="M88 38V284" stroke="#444d71" />
        {series(5).map(i => <rect key={i} x="17" y={67 + i * 29} width="53" height="6" rx="3" fill={i ? "#505b8b" : "#a1afff"} />)}
        <path d="M114 70H241" stroke="#f1f1ff" strokeWidth="9" strokeLinecap="round" />
        {[87, 130, 46, 90, 112, 72, 150, 105, 134].map((h, i) =>
          <rect key={i} x={114 + 31 * i} y={251 - h} width="21" height={h} rx="4" fill="url(#svc-blue)" />
        )}
      </Screen>
      <g transform="translate(226 206)">
        <Frame width={250} height={148}>
          <path d="M24 30H102" stroke="#9cafff" strokeWidth="6" strokeLinecap="round" />
          <path d="M23 113H230M23 81H230M23 49H230" stroke="#839cff" opacity=".2" />
          <path d="M23 116Q54 62 87 92T157 74T225 34" fill="none" stroke="url(#svc-light)" strokeWidth="4" />
          <circle cx="225" cy="34" r="6" fill="#fff" stroke="#788cff" strokeWidth="4" />
        </Frame>
      </g>
    </g>
  );
}

function Rosette() {
  return (
    <g fill="none" stroke="url(#svc-light)" strokeWidth="2.5">
      {series(32).map(i => <ellipse key={i} rx="111" ry="43" transform={`rotate(${i * 5.625})`} />)}
    </g>
  );
}

function Posters() {
  return (
    <g transform="translate(320 236)">
      {[-15, 12].map(angle => (
        <g key={angle} transform={`rotate(${angle}) translate(${angle * 4} 0)`}>
          <rect x="-133" y="-176" width="266" height="352" fill="url(#svc-surface)" stroke="#747fc3" />
          {series(15).map(i => <path key={i} d={`M-133 ${-170 + i * 13}L133 ${-20 + i * 13}`} stroke="#5b6cff" strokeWidth="3" />)}
        </g>
      ))}
      <g transform="rotate(-4)">
        <rect x="-133" y="-176" width="266" height="352" fill="url(#svc-blue)" stroke="#b9c8ff" strokeWidth="2" />
        <text x="0" y="-97" textAnchor="middle" fontSize="82" letterSpacing="-4">FORM</text>
        <path d="M-110 -80H110M-110 148H110" stroke="#fff" />
        <g transform="translate(0 35) scale(.91)"><Rosette /></g>
        <path d="M-110 160H-57M57 160H110" stroke="#fff" strokeWidth="4" />
      </g>
    </g>
  );
}

function Social() {
  return (
    <g transform="translate(318 235)">
      {[-1, 1].map(side => (
        <g key={side} transform={`translate(${side * 141} 0) rotate(${side * 12}) scale(.82) translate(-120 -151)`}>
          <Frame width={240} height={302}>
            <circle cx="29" cy="27" r="11" fill="#838cff" />
            <path d="M53 27H117M23 263H185M23 278H130" stroke="#96a1e8" strokeWidth="6" strokeLinecap="round" />
            <rect x="15" y="54" width="210" height="182" rx="6" fill="url(#svc-blue)" />
            <g transform="translate(120 145) scale(.75)"><Rosette /></g>
          </Frame>
        </g>
      ))}
      <g transform="translate(-127 -167)">
        <Frame width={254} height={334}>
          <circle cx="32" cy="33" r="14" fill="#869dff" />
          <path d="M60 33H138M19 301H204" stroke="#bac6ff" strokeWidth="6" strokeLinecap="round" />
          <rect x="14" y="65" width="226" height="166" rx="7" fill="url(#svc-blue)" />
          <g transform="translate(14 65)" clipPath="url(#svc-post)">
            <g transform="translate(-64 0)"><Ribbon /></g>
          </g>
          <path d="M34 277C-2 252 24 238 34 252C47 237 69 254 34 277ZM70 261A13 13 0 1 1 78 273L67 277Z" fill="none" stroke="#dce3ff" strokeWidth="3" />
        </Frame>
      </g>
    </g>
  );
}

function Identity() {
  return (
    <g transform="translate(67 126) skewY(-10)">
      <Frame width={240} height={265}>
        <text x="120" y="167" textAnchor="middle" fontSize="132" letterSpacing="-8">Aa</text>
        <path d="M17 76H223M17 167H223M17 208H156M17 224H98" stroke="#b9caff" opacity=".5" />
      </Frame>
      <g transform="translate(256 0)">
        <Frame width={232} height={192}>
          <g transform="translate(116 96) scale(.72)"><Rosette /></g>
        </Frame>
        {["#232ca8", "#5365ff", "#95a4ff", "#efedf1"].map((color, i) =>
          <rect key={color} x={60 * i} y="211" width="52" height="60" fill={color} rx="9" stroke="#a9b1ff" />
        )}
      </g>
    </g>
  );
}

const artwork: Record<string, () => JSX.Element> = {
  "website-development": Website,
  "app-development": AppScreens,
  "saas-platforms": Platform,
  "poster-design": Posters,
  "social-media-management": Social,
  "brand-identity": Identity,
};

export default function ServiceArtwork({ slug }: { slug: string }) {
  const Drawing = artwork[slug] ?? Website;
  return (
    <svg className="service-art" viewBox="0 0 640 480" aria-hidden="true" fill="#f5f4ff">
      <defs>
        <linearGradient id="svc-surface" x2=".55" y2="1">
          <stop stopColor="#394980" /><stop offset=".35" stopColor="#171f45" /><stop offset="1" stopColor="#080b1c" />
        </linearGradient>
        <linearGradient id="svc-edge" x2=".7" y2="1">
          <stop stopColor="#f3f6ff" /><stop offset=".54" stopColor="#8595ff" /><stop offset="1" stopColor="#374588" />
        </linearGradient>
        <linearGradient id="svc-blue" x2=".45" y2="1">
          <stop stopColor="#b9d7ff" /><stop offset=".32" stopColor="#6278ff" />
          <stop offset=".74" stopColor="#3245eb" /><stop offset="1" stopColor="#152494" />
        </linearGradient>
        <linearGradient id="svc-light" x2=".8" y2="1">
          <stop stopColor="#809eff" /><stop offset=".56" stopColor="#fff" /><stop offset="1" stopColor="#839fff" />
        </linearGradient>
        <clipPath id="svc-banner"><rect width="392" height="174" rx="8" /></clipPath>
        <clipPath id="svc-mobile"><rect width="158" height="180" rx="11" /></clipPath>
        <clipPath id="svc-post"><rect width="226" height="166" rx="7" /></clipPath>
      </defs>
      <Drawing />
    </svg>
  );
}
