import Link from "next/link";
import { container } from "@/components/ui/styles";
import { type CaseFile, cases, getNeighbours } from "@/content/cases";

const cardClass =
  "group block rounded border border-border bg-surface p-5 transition-colors duration-150 ease-out hover:border-faint";

export function CasePager({ slug }: { slug: string }) {
  const { prev, next } = getNeighbours(slug);
  // With no next page, point at the case still being built, if there is one.
  const upcoming: CaseFile | undefined = next
    ? undefined
    : cases.find((c) => c.status === "in progress" && c.slug === null);

  return (
    <nav aria-label="More case files" className="border-t border-border">
      <div className={`${container} grid gap-4 py-12 sm:grid-cols-2`}>
        {prev ? (
          <Link href={`/cases/${prev.slug}`} className={cardClass}>
            <p className="font-mono text-xs text-muted">
              <span aria-hidden="true">← </span>previous · {prev.id}
            </p>
            <p className="mt-2 text-lg font-medium">{prev.title}</p>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {next ? (
          <Link href={`/cases/${next.slug}`} className={`${cardClass} sm:text-right`}>
            <p className="font-mono text-xs text-muted">
              next · {next.id}
              <span aria-hidden="true"> →</span>
            </p>
            <p className="mt-2 text-lg font-medium">{next.title}</p>
          </Link>
        ) : upcoming ? (
          <div className="rounded border border-dashed border-faint p-5 sm:text-right">
            <p className="font-mono text-xs text-muted">next · {upcoming.id}</p>
            <p className="mt-2 font-mono text-sm text-muted">in progress</p>
          </div>
        ) : null}
      </div>
    </nav>
  );
}
