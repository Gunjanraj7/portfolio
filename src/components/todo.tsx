const markerClass =
  "inline-block rounded border border-dashed border-faint px-1.5 py-0.5 font-mono text-xs text-muted";

/** A visible marker for content that is still missing. Easy to grep: "[TODO:" */
export function Todo({ children }: { children: string }) {
  return <span className={markerClass}>{`[TODO: ${children}]`}</span>;
}

/** Marks copy drafted for you to rewrite in your own words. Grep: "[DRAFT:" */
export function Draft() {
  return <span className={markerClass}>[DRAFT: review]</span>;
}
