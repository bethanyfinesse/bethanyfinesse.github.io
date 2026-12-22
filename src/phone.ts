import list from "./phoneImages.json";

/** Phones (≤ 700px wide when the page loads) get lighter images and no looping or scroll-linked motion. */
export const PHONE = typeof window !== "undefined" && window.matchMedia("(max-width: 700px)").matches;
const SMALL = new Set<string>(list as string[]);
/** the phone-sized copy of an image (same picture, sized for a phone screen), or the original on bigger screens */
export const ph = (src: string) => (PHONE && SMALL.has(src) ? `/m${src}` : src);
