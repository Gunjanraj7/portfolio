import type { ReactNode } from "react";

/**
 * A key decision, laid out as Decision / Options I considered / Trade-off / Why.
 *
 *   <Decision n="01" title="...">
 *     <Options>...</Options>
 *     <TradeOff>...</TradeOff>
 *     <Why>...</Why>
 *   </Decision>
 */
export function Decision({
  n,
  title,
  children,
}: {
  n: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="mt-6 overflow-hidden rounded border border-border bg-surface first:mt-0">
      <header className="border-b border-border px-5 py-4">
        <p className="font-mono text-xs text-muted">decision_{n}</p>
        <h3 className="mt-1 text-lg font-medium tracking-tight">{title}</h3>
      </header>
      <dl className="divide-y divide-border">{children}</dl>
    </article>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1.5 px-5 py-4 sm:grid-cols-[10rem_1fr] sm:gap-4">
      <dt className="font-mono text-xs text-muted sm:pt-0.5">{label}</dt>
      <dd className="text-sm leading-relaxed [&_li]:mt-1 [&_p]:mt-0 [&_p+p]:mt-2 [&_ul]:mt-0">
        {children}
      </dd>
    </div>
  );
}

export const Options = ({ children }: { children: ReactNode }) => (
  <Row label="options considered">{children}</Row>
);

export const TradeOff = ({ children }: { children: ReactNode }) => (
  <Row label="trade-off">{children}</Row>
);

export const Why = ({ children }: { children: ReactNode }) => (
  <Row label="why">{children}</Row>
);
