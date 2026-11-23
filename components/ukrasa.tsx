/* eslint-disable @next/next/no-img-element -- SVG украси; next/image не оптимизира SVG. */

/**
 * Украсите са SVG файлове, изнесени от коледните материали във Figma (public/ukrasa/).
 * Всички са декорация, затова alt="".
 */
type Props = { className?: string };

const RAZMERI = {
  zvezda: [338, 357],
  "zvezda-2": [422, 447],
  podarak: [516, 545],
  "podarak-naklonen": [340, 360],
} as const;

export function Ukrasa({ ime, className }: Props & { ime: keyof typeof RAZMERI }) {
  const [width, height] = RAZMERI[ime];
  return (
    <img
      src={`/ukrasa/${ime}.svg`}
      alt=""
      width={width}
      height={height}
      className={className}
      decoding="async"
      draggable={false}
    />
  );
}
