import { CopyEmailButton } from "@/components/copy-email-button";
import { ExternalLink } from "@/components/external-link";
import { Todo } from "@/components/todo";
import { container } from "@/components/ui/styles";
import { contact } from "@/content/home";
import { site } from "@/site.config";

const valueLink =
  "rounded text-text [overflow-wrap:anywhere] underline decoration-border underline-offset-4 transition-colors duration-150 ease-out hover:decoration-text";

// Label above value on phones so addresses never break mid-word.
const row =
  "grid grid-cols-1 gap-1.5 border-b border-border px-4 py-3 last:border-b-0 sm:grid-cols-[5.5rem_1fr] sm:items-center sm:gap-3";

const stripProtocol = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title">
      <div className={`${container} py-16 md:py-24`}>
        <p className="font-mono text-xs text-muted">contact</p>
        <h2
          id="contact-title"
          className="mt-2 max-w-2xl text-2xl font-medium tracking-tight md:text-3xl"
        >
          {contact.line}
        </h2>

        <dl className="mt-10 max-w-2xl rounded border border-border bg-surface text-sm">
          <div className={row}>
            <dt className="font-mono text-xs text-muted">email</dt>
            {/* The button wraps below the address on the narrowest phones. */}
            <dd className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-2">
              <a href={`mailto:${site.email}`} className={valueLink}>
                {site.email}
              </a>
              <CopyEmailButton email={site.email} className="shrink-0" />
            </dd>
          </div>
          <div className={row}>
            <dt className="font-mono text-xs text-muted">linkedin</dt>
            <dd className="min-w-0">
              {site.linkedin ? (
                <ExternalLink href={site.linkedin} className={valueLink}>
                  {stripProtocol(site.linkedin)}
                </ExternalLink>
              ) : (
                <Todo>linkedin url</Todo>
              )}
            </dd>
          </div>
          <div className={row}>
            <dt className="font-mono text-xs text-muted">github</dt>
            <dd className="min-w-0">
              <ExternalLink href={site.github} className={valueLink}>
                {stripProtocol(site.github)}
              </ExternalLink>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
