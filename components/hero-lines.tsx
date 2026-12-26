type RibbonLine = {
  d: string;
  stroke: string;
  opacity: number;
  width: number;
};

function lowerSweep(index: number, count: number): RibbonLine {
  const t = index / (count - 1);
  const startY = 590 + t * 330;
  const endY = 420 + t * 270;
  const lift = 80 + t * 80;

  return {
    d: `M -100 ${startY} C 280 ${startY - 6}, 760 ${startY - lift}, 1280 ${endY}`,
    stroke: t < 0.34 ? "#A9CEFF" : t < 0.7 ? "#017BFF" : "#2D318B",
    opacity: 0.26 + t * 0.28,
    width: t > 0.66 ? 1.15 : 1,
  };
}

function lowerCross(index: number, count: number): RibbonLine {
  const t = index / (count - 1);
  const startY = 780 + t * 150;
  const endY = 430 + t * 140;

  return {
    d: `M -40 ${startY} C 240 ${startY - 170}, 760 ${endY + 180}, 1280 ${endY}`,
    stroke: t < 0.45 ? "#4AA3FF" : "#017BFF",
    opacity: 0.5 + t * 0.16,
    width: 1.1,
  };
}

function upperFan(index: number, count: number): RibbonLine {
  const t = index / (count - 1);
  const startX = 1000 + t * 110;
  const startY = 286 + t * 6;
  const endX = 1280 + t * 280;
  const endY = -80 + t * 190;

  return {
    d: `M ${startX} ${startY} C ${startX + 30} ${startY - 90}, ${endX - 160} ${endY + 30}, ${endX} ${endY}`,
    stroke: t < 0.3 ? "#C5DEFF" : t < 0.66 ? "#6BB0FF" : "#017BFF",
    opacity: 0.38 + (1 - t) * 0.34,
    width: 1.05,
  };
}

const lowerLines = Array.from({ length: 40 }, (_, index) => lowerSweep(index, 40));
const crossLines = Array.from({ length: 14 }, (_, index) => lowerCross(index, 14));
const upperLines = Array.from({ length: 32 }, (_, index) => upperFan(index, 32));

function RibbonPaths({ lines }: { lines: RibbonLine[] }) {
  return lines.map((line) => (
    <path
      key={line.d}
      d={line.d}
      stroke={line.stroke}
      strokeOpacity={line.opacity}
      strokeWidth={line.width}
      strokeLinecap="round"
    />
  ));
}

export function HeroLines() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 z-0 hidden lg:block lg:[mask-image:linear-gradient(to_right,#000_0%,#000_60%,transparent_65%)] xl:[mask-image:linear-gradient(to_right,#000_0%,#000_52.5%,transparent_56%)]">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          fill="none"
        >
          <defs>
            <linearGradient id="hero-line-lower-fade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="10%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
            </linearGradient>
            <mask id="hero-line-lower-mask">
              <rect width="1440" height="900" fill="url(#hero-line-lower-fade)" />
            </mask>
          </defs>
          <g mask="url(#hero-line-lower-mask)">
            <RibbonPaths lines={lowerLines} />
            <RibbonPaths lines={crossLines} />
          </g>
        </svg>
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block"
        fill="none"
      >
        <defs>
          <linearGradient id="hero-line-upper-fade" x1="0.2" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="62%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <mask id="hero-line-upper-mask">
            <rect width="1440" height="900" fill="url(#hero-line-upper-fade)" />
          </mask>
        </defs>
        <g mask="url(#hero-line-upper-mask)">
          <RibbonPaths lines={upperLines} />
        </g>
      </svg>
    </>
  );
}

export function MobileHeroLines() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 390 280"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -left-4 top-16 z-0 h-56 w-[calc(100%+2rem)] lg:hidden"
      fill="none"
    >
      {Array.from({ length: 22 }, (_, index) => {
        const t = index / 21;
        const startY = 70 + t * 190;
        const endY = 36 + t * 150;
        return (
          <path
            key={startY}
            d={`M -20 ${startY} C 80 ${startY - 8}, 180 ${endY + 28}, 300 ${endY}`}
            stroke={t < 0.45 ? "#8FBEFF" : "#017BFF"}
            strokeOpacity={0.28 + t * 0.28}
            strokeWidth="1"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}
