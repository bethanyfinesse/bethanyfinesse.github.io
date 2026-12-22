import type { CSSProperties } from "react";

/** Splits a phrase into words that rise in one after another (like the case studies' headlines). */
export function Rise({ text, start = 0 }: { text: string; start?: number }) {
  const words = text.split(" ");
  return <>{words.map((w, i) => (
    <span key={i}>{i > 0 && " "}<span className="rd-word" style={{ "--i": start + i } as CSSProperties}>{w}</span></span>
  ))}</>;
}
