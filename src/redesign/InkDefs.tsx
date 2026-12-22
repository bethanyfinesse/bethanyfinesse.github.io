/**
 * Ink to match the cover wordmark: true letter shapes (no swelling), softly rounded corners,
 * and a fine grainy edge. How it works: the letter alpha is blurred a little (rounds the corners),
 * fine noise is added to it, then it's cut back at the 50% line — so the outline stays where the
 * font draws it, but the edge breaks into grain like ink on paper. Blur is sized per type size,
 * so small text stays readable and thin strokes (arrows, brackets) survive.
 */
type F = [id: string, blur: number, grain: number, grainFreq: number, spread: number, edge: number, speck: number];

const FILTERS: F[] = [
  ["ink-lg", 2.0, 0.6, 1.6, 2.5, 0.5, 0.36],   // section headings 46–96px
  ["ink-md", 1.35, 0.52, 1.8, 1.8, 0.49, 0.32], // titles + About headline 30–54px
  ["ink-sm", 0.8, 0.42, 2.0, 1.2, 0.46, 0.26],  // ( labels ) ~20px
  ["ink-body", 0.42, 0.3, 2.4, 0.8, 0.36, 0], // body, links
  ["ink-xs", 0.32, 0.25, 2.6, 0.6, 0.34, 0],  // small caps, cues
  ["ink-mono", 0.32, 0.25, 2.6, 0.6, 0.34, 0], // Space Mono notes
];

export function InkDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
      <defs>
        {FILTERS.map(([id, blur, grain, grainFreq, spread, edge, speck]) => (
          <filter key={id} id={id} x="-4%" y="-15%" width="108%" height="130%" colorInterpolationFilters="sRGB">
            <feMorphology in="SourceGraphic" operator="dilate" radius={spread} result="color" />
            <feGaussianBlur in="SourceAlpha" stdDeviation={blur} result="soft" />
            <feTurbulence type="fractalNoise" baseFrequency={grainFreq} numOctaves={2} seed={5} result="noise" />
            <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="noiseA" />
            <feComposite in="soft" in2="noiseA" operator="arithmetic" k1={0} k2={1} k3={grain} k4={-grain / 2} result="grainy" />
            <feComponentTransfer in="grainy" result="shape">
              <feFuncA type="linear" slope={10} intercept={-(edge * 10 - 0.5)} />
            </feComponentTransfer>
            <feComposite in="color" in2="shape" operator="in" result="inked" />
            {speck > 0 && <>
              {/* speckle inside the letters: fine film grain that lets a little of the background through, like ink on paper */}
              <feTurbulence type="fractalNoise" baseFrequency={0.8} numOctaves={2} seed={9} result="speckNoise" />
              <feColorMatrix in="speckNoise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="speckA" />
              <feComponentTransfer in="speckA" result="specks">
                <feFuncA type="linear" slope={speck * 5} intercept={-speck * 5 * 0.52} />
              </feComponentTransfer>
              <feComposite in="inked" in2="specks" operator="out" />
            </>}
          </filter>
        ))}
      </defs>
    </svg>
  );
}
