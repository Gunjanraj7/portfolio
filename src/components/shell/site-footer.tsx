import { ExternalLink } from "@/components/external-link";
import { Todo } from "@/components/todo";
import { container, textLink } from "@/components/ui/styles";
import { site } from "@/site.config";

const buildDate = process.env.BUILD_DATE;

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className={`${container} flex flex-col gap-4 py-8 lg:flex-row lg:items-center lg:justify-between`}>
        <p className="font-mono text-xs text-muted">
          built with next.js · deployed on vercel · last updated {buildDate}
        </p>

        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <li>
            <a href={`mailto:${site.email}`} className={textLink}>
              Email
            </a>
          </li>
          <li>
            {site.linkedin ? (
              <ExternalLink href={site.linkedin} className={textLink}>
                LinkedIn
              </ExternalLink>
            ) : (
              <Todo>linkedin url</Todo>
            )}
          </li>
          <li>
            <ExternalLink href={site.github} className={textLink}>
              GitHub
            </ExternalLink>
          </li>
        </ul>
      </div>
    </footer>
  );
}
