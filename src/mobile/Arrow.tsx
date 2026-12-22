/** Arrows drawn as icons, so phones never swap them for emoji. */
const D = {
  right: "M3 8h9M8.5 4l4 4-4 4",
  left: "M13 8H4M7.5 4l-4 4 4 4",
  up: "M8 13V4M4 7.5l4-4 4 4",
  down: "M8 3v9M4 8.5l4 4 4-4",
  out: "M4.5 11.5l7-7M5.5 4.5h6v6",
};
export function Arrow({ dir = "right" }: { dir?: keyof typeof D }) {
  return (
    <svg className="m-ar" viewBox="0 0 16 16" aria-hidden="true">
      <path d={D[dir]} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
