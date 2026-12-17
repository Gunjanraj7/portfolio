import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { Callout } from "@/components/case/callout";
import { CaseSection } from "@/components/case/case-section";
import { Decision, Options, TradeOff, Why } from "@/components/case/decision";
import { Screenshot } from "@/components/case/screenshot";
import { ExternalLink } from "@/components/external-link";

const linkClass =
  "rounded text-text underline decoration-border underline-offset-4 transition-colors duration-150 ease-out hover:decoration-text";

const components: MDXComponents = {
  p: (props) => <p className="mt-4 leading-relaxed first:mt-0" {...props} />,
  ul: (props) => (
    <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 marker:text-faint first:mt-0" {...props} />
  ),
  ol: (props) => (
    <ol className="mt-4 flex list-decimal flex-col gap-2 pl-5 marker:font-mono marker:text-muted first:mt-0" {...props} />
  ),
  li: (props) => <li className="pl-1 leading-relaxed" {...props} />,
  strong: (props) => <strong className="font-medium text-text" {...props} />,
  h3: (props) => <h3 className="mt-8 text-lg font-medium tracking-tight first:mt-0" {...props} />,
  code: (props) => (
    <code className="rounded border border-border bg-surface px-1 py-0.5 font-mono text-[0.85em]" {...props} />
  ),
  a: ({ href = "", ...props }) =>
    href.startsWith("http") ? (
      <ExternalLink href={href} className={linkClass} {...props} />
    ) : (
      <Link href={href} className={linkClass} {...props} />
    ),
  CaseSection,
  Decision,
  Options,
  TradeOff,
  Why,
  Screenshot,
  Callout,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
