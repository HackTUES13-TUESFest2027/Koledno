/**
 * Елхата от еквалайзер ленти от плаката във Figma („plakat“ → Vector).
 * Броят ленти на ред и размерите са измерени от експортирания SVG.
 * Декорация е, затова е скрита от екранните четци.
 */
const REDOVE = [2, 5, 9, 13, 17, 24, 28, 31, 5, 5];
const BAR_W = 40;
const STEP_X = 52;
const BAR_H = 313;
const STEP_Y = 345;
const WIDTH = Math.max(...REDOVE) * STEP_X - (STEP_X - BAR_W);
const HEIGHT = REDOVE.length * STEP_Y - (STEP_Y - BAR_H);

/** Стабилно „случайно“ число 0..1, за да е еднакъв HTML-ът при всеки build. */
const rnd = (i: number) => {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

export function Elha({ className }: { className?: string }) {
  let i = 0;
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMinYMax meet"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {/* Преливането от Figma: зелено горе вдясно, червено долу вляво. */}
        <linearGradient id="elha-grad" x1="1108" y1="1520" x2="73" y2="2072" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: "var(--k-grad-green)" }} />
          <stop offset="0.976" style={{ stopColor: "var(--k-grad-red)" }} />
        </linearGradient>
      </defs>
      <g fill="url(#elha-grad)" fillOpacity="0.8">
        {REDOVE.map((broi, red) =>
          Array.from({ length: broi }, (_, k) => {
            const n = i++;
            return (
              <rect
                key={n}
                className="eq-bar"
                x={k * STEP_X}
                y={red * STEP_Y}
                width={BAR_W}
                height={BAR_H}
                style={
                  {
                    "--d": `${(rnd(n) * 0.9).toFixed(2)}s`,
                    "--s": (0.45 + rnd(n + 99) * 0.45).toFixed(2),
                  } as React.CSSProperties
                }
              />
            );
          }),
        )}
      </g>
    </svg>
  );
}
