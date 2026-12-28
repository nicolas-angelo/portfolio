import Image from "next/image";
import { useId } from "react";
import { DecideRoutingArtwork } from "../components/projects/decide-routing-artwork";
import { IndexedArticle, probateQuery, probateTitle } from "../components/projects/longest-tail-indexed-article";
import { ZiomeNetwork } from "../components/projects/ziome-network";

export const projectArtNames = ["ziome", "ziome-overview", "agent-payments", "verifiable-identity", "decide", "eve", "ai-sdk", "clerk", "longest-tail", "memberstack", "fzn"] as const;
type ProjectArt = (typeof projectArtNames)[number];

function FingerprintTile({ placement, shadowId }: { placement: string; shadowId: string }) {
  const id = useId();

  return (
    <g className="identity-float-tile">
      <defs>
        <linearGradient id={`${id}-tile`} x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0%" stopColor="#45464e" />
          <stop offset="50%" stopColor="#24252a" />
          <stop offset="100%" stopColor="#141519" />
        </linearGradient>
        <linearGradient id={`${id}-rim`} x1="0.1" y1="0" x2="0.75" y2="1">
          <stop offset="0%" stopColor="#a8aab5" />
          <stop offset="34%" stopColor="#4c4d55" />
          <stop offset="88%" stopColor="#0f1013" />
        </linearGradient>
        <radialGradient id={`${id}-sheen`} cx="28%" cy="14%" r="68%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.24" />
          <stop offset="55%" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-scan-glow`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a7dfc6" stopOpacity="0" />
          <stop offset="50%" stopColor="#a7dfc6" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#a7dfc6" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${id}-scan-clip`}>
          <rect x="10" y="16" width="72" height="62" rx="14" />
        </clipPath>
      </defs>
      <g filter={`url(#${shadowId})`} transform={placement}>
        <rect width="92" height="92" rx="22" fill={`url(#${id}-tile)`} stroke={`url(#${id}-rim)`} strokeWidth="1.4" />
        <rect width="92" height="92" rx="22" fill={`url(#${id}-sheen)`} />
        <svg
          x="22"
          y="22"
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#e5e7eb"
          strokeOpacity="0.88"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" stroke="#a5b4fc" strokeOpacity="1" />
          <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
          <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
          <path d="M2 12a10 10 0 0 1 18-6" strokeOpacity="0.5" />
          <path d="M2 16h.01" strokeOpacity="0.5" />
          <path d="M21.8 16c.2-2 .131-5.354 0-6" strokeOpacity="0.5" />
          <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" strokeOpacity="0.72" />
          <path d="M8.65 22c.21-.66.45-1.32.57-2" strokeOpacity="0.72" />
          <path d="M9 6.8a6 6 0 0 1 9 5.2v2" strokeOpacity="0.72" />
        </svg>
        <g clipPath={`url(#${id}-scan-clip)`}>
          <g className="identity-scan-beam">
            <rect x="14" y="40" width="64" height="14" fill={`url(#${id}-scan-glow)`} />
            <line x1="16" y1="47" x2="76" y2="47" stroke="#a7dfc6" strokeWidth="1.4" strokeLinecap="round" />
          </g>
        </g>
        <circle className="identity-scan-led" cx="76" cy="16" r="3.6" fill="#a7dfc6" />
      </g>
    </g>
  );
}

export function ProjectArtwork({ art }: { art: ProjectArt }) {
  switch (art) {
    case "ziome":
      return <div className="project-art" data-art={art}><ZiomeNetwork /></div>;
    case "ziome-overview":
    case "agent-payments": {
      const overview = art === "ziome-overview";
      return (
        <div
          className="project-art"
          data-art={art}
          role="img"
          aria-label={overview ? "A black hexagonal agent with a fingerprint scanner and a payment card" : "An agent holding a payment card"}
        >
          <div>
          <svg
            viewBox={overview ? "8 36 244 202" : "14 62 222 172"}
            className={overview ? "h-44 w-auto overflow-visible" : "h-40 w-auto overflow-visible"}
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ap-slab" x1="0" y1="0" x2="0.6" y2="1">
                <stop offset="0%" stopColor="#3b3d45" />
                <stop offset="50%" stopColor="#1f2026" />
                <stop offset="100%" stopColor="#121317" />
              </linearGradient>
              <linearGradient id="ap-rim" x1="0" y1="0" x2="0.7" y2="1">
                <stop offset="0%" stopColor="#a2a4b0" />
                <stop offset="35%" stopColor="#4a4c55" />
                <stop offset="90%" stopColor="#0f1013" />
              </linearGradient>
              <radialGradient id="ap-sheen" cx="22%" cy="0%" r="80%">
                <stop offset="0%" stopColor="#fff" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#fff" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="ap-card" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#a3adf2" />
                <stop offset="55%" stopColor="#5d68b8" />
                <stop offset="100%" stopColor="#2b3166" />
              </linearGradient>
              <linearGradient id="ap-card-band" x1="0" y1="0" x2="1" y2="0.6">
                <stop offset="30%" stopColor="#fff" stopOpacity="0" />
                <stop offset="48%" stopColor="#fff" stopOpacity="0.13" />
                <stop offset="62%" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="ap-card-edge" x1="0" y1="0" x2="0.4" y2="1">
                <stop offset="0%" stopColor="#fff" stopOpacity="0.55" />
                <stop offset="50%" stopColor="#fff" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#000" stopOpacity="0.3" />
              </linearGradient>
              <linearGradient id="ap-chip" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f1f2f6" />
                <stop offset="45%" stopColor="#b4b8c4" />
                <stop offset="100%" stopColor="#6c707c" />
              </linearGradient>
              <filter id="ap-shadow" x="-50%" y="-50%" width="200%" height="220%">
                <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#000" floodOpacity="0.7" />
              </filter>
              <filter id="ap-glow">
                <feGaussianBlur stdDeviation="2.4" />
              </filter>
              <path
                id="ap-hex-body"
                d="M 142.68 128.25 A 11.50 11.50 0 0 1 142.68 139.75 L 118.32 181.94 A 11.50 11.50 0 0 1 108.36 187.69 L 59.64 187.69 A 11.50 11.50 0 0 1 49.68 181.94 L 25.32 139.75 A 11.50 11.50 0 0 1 25.32 128.25 L 49.68 86.06 A 11.50 11.50 0 0 1 59.64 80.31 L 108.36 80.31 A 11.50 11.50 0 0 1 118.32 86.06 Z"
              />
            </defs>

            {overview && (
              <FingerprintTile placement="translate(28 66) rotate(-13 31 31) scale(0.68)" shadowId="ap-shadow" />
            )}

            <g className="agent-pay-float-agent">
              <g
                filter="url(#ap-shadow)"
                transform={overview ? "translate(130 137) rotate(-4) scale(1.08) translate(-84 -134)" : "rotate(-4 84 134)"}
              >
                <use href="#ap-hex-body" fill="url(#ap-slab)" stroke="url(#ap-rim)" strokeWidth="1.4" />
                <use href="#ap-hex-body" fill="url(#ap-sheen)" />
                <g transform="translate(73 140) rotate(-19)">
                  <g className="agent-pay-eyes">
                    <rect x="-6.75" y="-12.5" width="13.5" height="25" rx="6.75" fill="#fff" filter="url(#ap-glow)" opacity="0.42" />
                    <rect x="-6.75" y="-12.5" width="13.5" height="25" rx="6.75" fill="#f5f6fa" />
                  </g>
                </g>
                <g transform="translate(103 131) rotate(-19)">
                  <g className="agent-pay-eyes">
                    <rect x="-5.25" y="-10" width="10.5" height="20" rx="5.25" fill="#fff" filter="url(#ap-glow)" opacity="0.42" />
                    <rect x="-5.25" y="-10" width="10.5" height="20" rx="5.25" fill="#f5f6fa" />
                  </g>
                </g>
              </g>
            </g>

            <g className="agent-pay-float-card">
            <g filter="url(#ap-shadow)" transform={overview ? "translate(171 147) rotate(13) scale(0.74)" : "translate(116 138) rotate(13)"}>
              <rect width="104" height="66" rx="5.5" fill="url(#ap-card)" />
              <rect width="104" height="66" rx="5.5" fill="url(#ap-card-band)" />
              <rect width="104" height="66" rx="5.5" fill="url(#ap-sheen)" />
              <rect x="0.5" y="0.5" width="103" height="65" rx="5" stroke="url(#ap-card-edge)" />
              <rect x="11" y="21" width="15" height="11.5" rx="2.2" fill="url(#ap-chip)" stroke="#00000040" strokeWidth="0.5" />
              <path d="M11 25h4.5M11 28.5h4.5M21.5 25H26M21.5 28.5H26M15.5 21v11.5M21.5 21v11.5" stroke="#00000038" strokeWidth="0.5" />
              <path d="M31 24.2a5 5 0 0 1 0 5.6M33.6 22.6a8 8 0 0 1 0 8.8M36.2 21a11 11 0 0 1 0 12" stroke="#ffffffa0" strokeWidth="1" strokeLinecap="round" />
              <text x="11" y="47" fontSize="5.8" textLength="76" lengthAdjust="spacing" fill="#ffffffd9" style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}>
                •••• •••• •••• 0402
              </text>
              <rect x="11" y="54" width="26" height="2.4" rx="1.2" fill="#ffffff59" />
              <svg x="88" y="8" width="6" height="12" viewBox="600 200 800 1600">
                <path fill="#fff" d="M 874.335938 1023.640625 C 874.335938 1173.453125 951.757812 1251.386719 1106.601562 1257.4375 C 1177.226562 1260.46875 1233.71875 1281.40625 1276.085938 1320.25 C 1323 1364.636719 1346.460938 1426.679688 1346.460938 1506.375 C 1346.460938 1580.53125 1323.507812 1640.554688 1277.601562 1686.453125 C 1235.234375 1728.828125 1178.234375 1750.015625 1106.601562 1750.015625 L 1106.601562 1579.765625 C 1141.914062 1579.765625 1165.371094 1572.453125 1176.976562 1557.828125 C 1189.578125 1542.691406 1195.882812 1525.539062 1195.882812 1506.375 C 1195.882812 1487.207031 1189.324219 1470.5625 1176.210938 1456.4375 C 1159.5625 1437.269531 1136.359375 1427.6875 1106.601562 1427.6875 C 804.964844 1427.6875 653.898438 1293.007812 653.398438 1023.640625 C 652.886719 785.058594 778.234375 584.054688 1029.445312 420.625 L 673.070312 420.625 L 673.070312 250.375 L 1335.867188 250.375 L 1335.867188 420.625 C 1028.179688 611.292969 874.335938 812.296875 874.335938 1023.640625 Z" />
              </svg>
            </g>
            </g>
          </svg>
          </div>
        </div>
      );
    }
    case "verifiable-identity":
      return (
        <div
          className="project-art"
          data-art={art}
          role="img"
          aria-label="A pebble-shaped agent paired with an animated biometric fingerprint scanner tile"
        >
          <div>
            <svg viewBox="14 44 222 174" className="h-[10rem] w-auto overflow-visible" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="id-pebble" x1="0.15" y1="0.05" x2="0.75" y2="0.95">
                  <stop offset="0%" stopColor="#7c808f" />
                  <stop offset="48%" stopColor="#4b4e59" />
                  <stop offset="100%" stopColor="#2d3039" />
                </linearGradient>
                <linearGradient id="id-pebble-rim" x1="0.1" y1="0" x2="0.75" y2="1">
                  <stop offset="0%" stopColor="#d4d7e3" />
                  <stop offset="38%" stopColor="#7a7d8a" />
                  <stop offset="90%" stopColor="#292b33" />
                </linearGradient>
                <filter id="id-shadow" x="-50%" y="-50%" width="200%" height="220%">
                  <feDropShadow dx="0" dy="14" stdDeviation="10" floodColor="#000" floodOpacity="0.75" />
                </filter>
                <filter id="id-glow">
                  <feGaussianBlur stdDeviation="2.4" />
                </filter>
                <path
                  id="id-pebble-body"
                  d="M 165 55 C 132 52, 109 69, 108 98 C 107 128, 129 156, 161 160 C 194 164, 223 144, 226 113 C 229 81, 201 58, 165 55 Z"
                />
              </defs>

              <g className="identity-float-pebble">
                <g filter="url(#id-shadow)">
                  <use href="#id-pebble-body" fill="url(#id-pebble)" stroke="url(#id-pebble-rim)" strokeWidth="1.4" />
                  <use href="#id-pebble-body" fill="url(#id-sheen)" />
                  <g transform="translate(146 108) rotate(10)">
                    <g className="identity-pebble-eye">
                      <rect x="-8" y="-3.75" width="16" height="7.5" rx="3.75" fill="#fff" filter="url(#id-glow)" opacity="0.42" />
                      <rect x="-8" y="-3.75" width="16" height="7.5" rx="3.75" fill="#f5f6fa" />
                    </g>
                  </g>
                  <g transform="translate(176.5 114) rotate(10)">
                    <g className="identity-pebble-eye">
                      <rect x="-9.5" y="-4.25" width="19" height="8.5" rx="4.25" fill="#fff" filter="url(#id-glow)" opacity="0.42" />
                      <rect x="-9.5" y="-4.25" width="19" height="8.5" rx="4.25" fill="#f5f6fa" />
                    </g>
                  </g>
                </g>
              </g>

              <FingerprintTile placement="translate(34 106) rotate(-10 46 46)" shadowId="id-shadow" />
            </svg>
          </div>
        </div>
      );
    case "decide":
      return <DecideRoutingArtwork />;
    case "eve":
      return (
        <div className="project-art" data-art={art} role="img" aria-label="EVE and Clerk logos on overlapping tiles">
          <div className="flex items-center">
            <div className="partner-tile -rotate-9">
              <Image src="/images/eve-mark.svg" alt="" width={48} height={15} />
            </div>
            <div className="partner-tile relative z-10 mt-5 -ml-3 rotate-8">
              <Image src="/icons/clerk.svg" alt="" width={36} height={36} />
            </div>
          </div>
        </div>
      );
    case "ai-sdk":
      return (
        <div className="project-art" data-art={art} role="img" aria-label="Vercel AI SDK and Clerk logos on overlapping tiles">
          <div className="flex items-center">
            <div className="partner-tile -rotate-9 text-neutral-100">
              <svg viewBox="0 0 24 24" className="size-8" fill="currentColor" aria-hidden="true">
                <path d="M12 3.5 22 20.5H2L12 3.5Z" />
              </svg>
            </div>
            <div className="partner-tile relative z-10 mt-5 -ml-3 rotate-8">
              <Image src="/icons/clerk.svg" alt="" width={36} height={36} />
            </div>
          </div>
        </div>
      );
    case "clerk":
      return (
        <div className="project-art" data-art={art} role="img" aria-label="Clerk logo and a terminal showing $ clerk init">
          <div className="flex items-center">
            <div className="partner-tile -rotate-9">
              <Image src="/icons/clerk.svg" alt="" width={36} height={36} />
            </div>
            <div className="partner-tile clerk-prompt-tile relative z-10 mt-6 -ml-4 rotate-6">
              <div className="absolute top-3 left-3.5 flex gap-1" aria-hidden="true">
                <span className="size-1.5 rounded-full bg-neutral-200/80" />
                <span className="size-1.5 rounded-full bg-neutral-400/70" />
                <span className="size-1.5 rounded-full bg-neutral-500/65" />
              </div>
              <code className="translate-y-1.5 font-mono text-[13px] font-medium whitespace-nowrap text-neutral-100">
                <span className="text-indigo-300">$</span> clerk init
              </code>
            </div>
          </div>
        </div>
      );
    case "longest-tail":
      return (
        <div
          className="project-art"
          data-art={art}
          role="img"
          aria-label={`AI writes and publishes “${probateTitle}.” A Google search for “${probateQuery}” finds the indexed article.`}
        >
          <IndexedArticle />
        </div>
      );
    case "memberstack":
      return (
        <div className="project-art" data-art={art} role="img" aria-label="The Memberstack React, DOM, and Admin packages revolve around the npm logo">
          <MemberstackPackages />
        </div>
      );
    case "fzn":
      return (
        <div className="project-art" data-art={art} aria-hidden="true">
          <div className="fzn-dashboard">
            <Image
              src="/images/fzn-dashboard.png"
              alt=""
              width={1438}
              height={994}
              sizes="(min-width: 1240px) 625px, (min-width: 640px) 52vw, 100vw"
            />
          </div>
        </div>
      );
  }
}

function MemberstackPackages() {
  return (
    <div className="memberstack-orbit">
      <span className="memberstack-npm">
        <svg viewBox="0 30 128 68" fill="currentColor" aria-hidden="true">
          <path d="M2 38.5h124v43.71H64v7.29H36.44v-7.29H2Zm6.89 36.43h13.78V53.07h6.89v21.86h6.89V45.79H8.89Zm34.44-29.14v36.42h13.78v-7.28h13.78V45.79Zm13.78 7.29H64v14.56h-6.89Zm20.67-7.29v29.14h13.78V53.07h6.89v21.86h6.89V53.07h6.89v21.86h6.89V45.79Z" />
        </svg>
      </span>
      {["react", "dom", "admin"].map((name) => (
        <code key={name} className="memberstack-orbiter satin rounded-lg px-2.5 py-1.5 font-mono text-[clamp(8px,3cqw,11px)] text-neutral-200">
          @memberstack/<span className="text-indigo-300">{name}</span>
        </code>
      ))}
    </div>
  );
}
