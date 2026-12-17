import type { ReactNode } from "react";

export function SectionHeader({
  id,
  label,
  title,
  aside,
}: {
  id: string;
  label: string;
  title: string;
  aside?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div>
        <p className="font-mono text-xs text-muted">{label}</p>
        <h2 id={id} className="mt-2 text-2xl font-medium tracking-tight md:text-3xl">
          {title}
        </h2>
      </div>
      {aside}
    </div>
  );
}
