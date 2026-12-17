import Link from "next/link";
import { Draft, Todo } from "@/components/todo";
import type { CaseFile } from "@/content/cases";
import { cx } from "@/lib/cx";

export function StatusLabel({ status }: { status: CaseFile["status"] }) {
  return (
    <span className="flex items-center gap-2 font-mono text-xs whitespace-nowrap text-muted">
      <span
        aria-hidden="true"
        className={cx(
          "size-2 shrink-0 rounded-full",
          status === "shipped" ? "bg-online" : "border border-muted",
        )}
      />
      status: {status}
    </span>
  );
}

export function CaseCard({ file }: { file: CaseFile }) {
  const href = file.slug ? `/cases/${file.slug}` : null;

  return (
    <article
      aria-labelledby={`${file.id}-title`}
      className={cx(
        "group relative grid gap-4 rounded border p-5 md:grid-cols-[10.5rem_1fr_auto] md:gap-x-8 md:gap-y-0 md:p-6",
        href
          ? "border-border bg-surface transition-colors duration-150 ease-out hover:border-faint has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-accent"
          : "border-dashed border-faint",
      )}
    >
      <div className="flex items-center justify-between gap-2 md:flex-col md:items-start md:justify-start">
        <p className="font-mono text-sm text-text">{file.id}</p>
        <StatusLabel status={file.status} />
      </div>

      <div className="min-w-0">
        <h3 id={`${file.id}-title`} className="text-xl font-medium tracking-tight">
          {href && file.title ? (
            // The link stretches over the whole card (after:inset-0).
            <Link href={href} className="after:absolute after:inset-0 focus-visible:outline-none">
              {file.title}
            </Link>
          ) : (
            <Todo>case title</Todo>
          )}
        </h3>
        <p className="mt-2 text-muted">
          {file.summary ?? <Todo>one-line summary</Todo>}
        </p>
        {file.tags.length > 0 && (
          <ul aria-label="Domain tags" className="mt-4 flex flex-wrap gap-2">
            {file.tags.map((tag) => (
              <li
                key={tag}
                className="rounded border border-border px-1.5 py-0.5 font-mono text-xs text-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="font-mono text-xs text-muted md:self-center">
        {href ? (
          <span
            aria-hidden="true"
            className="transition-colors duration-150 ease-out group-hover:text-accent"
          >
            open case →
          </span>
        ) : (
          "in progress"
        )}
      </p>

      {file.prd && (
        <div className="prd-reveal md:col-span-3">
          <div>
            <div className="border-t border-border pt-4 md:mt-6 md:ml-[calc(10.5rem+2rem)]">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-xs text-muted">mini-prd</p>
                {file.prd.draft && <Draft />}
              </div>
              <dl className="mt-3 grid gap-2 text-sm">
              {(
                [
                  ["problem", file.prd.problem],
                  ["users", file.prd.users],
                  ["key decision", file.prd.decision],
                ] as const
              ).map(([label, text]) => (
                <div key={label} className="grid gap-0.5 sm:grid-cols-[7.5rem_1fr] sm:gap-3">
                  <dt className="font-mono text-xs text-muted sm:pt-0.5">{label}</dt>
                  <dd className="text-text">{text}</dd>
                </div>
              ))}
              </dl>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
