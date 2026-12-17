import Link from "next/link";
import type { ReactNode } from "react";
import { ExternalLink } from "@/components/external-link";
import { StatusLabel } from "@/components/home/case-card";
import { Todo } from "@/components/todo";
import { container } from "@/components/ui/styles";
import type { CaseFile } from "@/content/cases";

const stripProtocol = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

const valueLink =
  "rounded text-text underline decoration-border underline-offset-4 [overflow-wrap:anywhere] transition-colors duration-150 ease-out hover:decoration-text";

function BriefRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 border-b border-border px-4 py-3 last:border-b-0 sm:grid-cols-[7rem_1fr] sm:gap-3">
      <dt className="text-muted">{label}</dt>
      <dd className="text-text">{children}</dd>
    </div>
  );
}

export function CaseHeader({ file }: { file: CaseFile }) {
  return (
    <header className="border-b border-border">
      <div className={`${container} py-12 md:py-16`}>
        <Link href="/#case-files" className="rounded font-mono text-xs text-muted hover:text-text">
          <span aria-hidden="true">← </span>case files
        </Link>

        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="font-mono text-sm text-text">{file.id}</span>
          <StatusLabel status={file.status} />
        </div>
        <h1 className="mt-3 text-4xl font-medium tracking-tight md:text-5xl">{file.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          {file.summary ?? <Todo>one-line summary</Todo>}
        </p>

        <dl
          aria-label="Brief"
          className="mt-10 max-w-3xl rounded border border-border bg-surface font-mono text-xs"
        >
          <BriefRow label="role">{file.role ?? <Todo>role</Todo>}</BriefRow>
          <BriefRow label="timeline">{file.timeline ?? <Todo>timeline</Todo>}</BriefRow>
          <BriefRow label="stack">
            {file.stack?.length ? file.stack.join(" · ") : <Todo>stack</Todo>}
          </BriefRow>
          <BriefRow label="live">
            {file.live ? (
              <ExternalLink href={file.live} className={valueLink}>
                {stripProtocol(file.live)}
              </ExternalLink>
            ) : (
              <Todo>live url</Todo>
            )}
          </BriefRow>
          <BriefRow label="repo">
            {file.repo ? (
              <ExternalLink href={file.repo} className={valueLink}>
                {stripProtocol(file.repo)}
              </ExternalLink>
            ) : (
              "private"
            )}
          </BriefRow>
        </dl>
      </div>
    </header>
  );
}
