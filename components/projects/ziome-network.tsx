const networkWidth = 360;
const networkHeight = 204;

const agents = [
  { x: 86, y: 104, tilt: -9, delay: 0 },
  { x: 177, y: 51, tilt: 5, delay: 0.45 },
  { x: 280, y: 95, tilt: 8, delay: 0.95 },
  { x: 187, y: 155, tilt: -5, delay: 1.45 },
];

const signals = [
  { path: "M86 104Q117 52 177 51", delay: 0.85 },
  { path: "M177 51Q234 38 280 95", delay: 1.45 },
  { path: "M280 95Q206 116 86 104", delay: 2.05 },
  { path: "M280 95Q252 149 187 155", delay: 2.55 },
  { path: "M187 155Q154 105 177 51", delay: 3.2 },
  { path: "M187 155Q126 157 86 104", delay: 3.7 },
  { path: "M177 51Q220 90 187 155", delay: 4.45 },
];

export function ZiomeNetwork() {
  return (
    <div
      className="ziome-network"
      role="img"
      aria-label="Four agents come online one at a time and exchange signals across the network"
      style={{ aspectRatio: `${networkWidth} / ${networkHeight}` }}
    >
      <svg className="ziome-signals" viewBox={`0 0 ${networkWidth} ${networkHeight}`} fill="none" aria-hidden="true">
        {signals.map(({ path, delay }) => (
          <path
            key={path}
            className="ziome-signal"
            d={path}
            pathLength={100}
            style={{ animationDelay: `${delay}s` }}
          />
        ))}
      </svg>
      {agents.map(({ x, y, tilt, delay }) => (
        <div
          key={x}
          className="partner-tile ziome-agent-tile text-neutral-200"
          data-peer={delay > 0 || undefined}
          style={{
            left: `${(x / networkWidth) * 100}%`,
            top: `${(y / networkHeight) * 100}%`,
            rotate: `${tilt}deg`,
            animationDelay: `${delay}s`,
          }}
        >
          <svg
            className="size-6 drop-shadow-[0_1px_2px_#0009]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <rect x="4.5" y="7" width="15" height="12" rx="4" />
            <path d="M12 7V4.5m-7.5 8H2.75m16.75 0h1.75M9 12v1.75m6-1.75v1.75" />
          </svg>
        </div>
      ))}
    </div>
  );
}
