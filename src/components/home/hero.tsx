import { ExternalLink } from "@/components/external-link";
import { buttonOutline, buttonPrimary, container } from "@/components/ui/styles";
import { caseCounts } from "@/content/cases";
import { hero } from "@/content/home";
import { site } from "@/site.config";

export function Hero() {
  const readout = [
    ...hero.readout,
    {
      key: "case files",
      value: `${caseCounts.shipped} shipped · ${caseCounts.inProgress} in progress`,
    },
  ];

  return (
    <section aria-labelledby="hero-title" className="relative isolate border-b border-border">
      <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />

      <div className={`${container} grid gap-12 py-20 md:py-28 xl:grid-cols-[1fr_21rem] xl:items-end`}>
        <div>
          <p className="font-mono text-xs text-accent">{hero.label}</p>
          <h1
            id="hero-title"
            className="mt-5 text-[2.5rem] leading-[1.08] font-medium tracking-tight md:text-6xl"
          >
            {hero.headline[0]}{" "}
            <span className="md:block">{hero.headline[1]}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base text-muted md:text-lg">{hero.subline}</p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#case-files" className={buttonPrimary}>
              View case files
            </a>
            <ExternalLink href={site.resume} className={buttonOutline}>
              Resume
            </ExternalLink>
          </div>
        </div>

        <dl className="max-w-md rounded border border-border bg-surface font-mono text-xs xl:max-w-none">
          {readout.map((row) => (
            <div
              key={row.key}
              className="flex flex-col gap-1 border-b border-border px-4 py-3 last:border-b-0"
            >
              <dt className="text-muted">{row.key}</dt>
              <dd className="text-text">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
