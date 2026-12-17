import type { ReactNode } from "react";
import { Draft } from "@/components/todo";
import { type CaseSectionId, caseSections } from "@/content/cases";

/**
 * One of the five fixed case-file sections. The title and number come from
 * `caseSections`, so every case reads in the same order with the same labels.
 */
export function CaseSection({
  id,
  draft = false,
  children,
}: {
  id: CaseSectionId;
  draft?: boolean;
  children: ReactNode;
}) {
  const index = caseSections.findIndex((s) => s.id === id);
  const label = caseSections[index]?.label ?? id;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="border-t border-border py-12 first:border-t-0 first:pt-0 md:py-16"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 id={`${id}-title`} className="text-2xl font-medium tracking-tight">
          <span className="mr-3 font-mono text-sm text-muted">
            {String(index + 1).padStart(2, "0")}
          </span>
          {label}
        </h2>
        {draft && <Draft />}
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}
