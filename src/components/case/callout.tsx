import type { ReactNode } from "react";

/** A single framed statement, e.g. the "how might we" question. */
export function Callout({ label, children }: { label: string; children: ReactNode }) {
  return (
    <aside className="my-8 rounded border border-border px-5 py-4">
      <p className="font-mono text-xs text-accent">{label}</p>
      <div className="mt-2 text-lg leading-snug [&_p]:mt-0">{children}</div>
    </aside>
  );
}
