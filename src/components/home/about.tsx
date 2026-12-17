import { Draft } from "@/components/todo";
import { container } from "@/components/ui/styles";
import { about } from "@/content/home";
import { SectionHeader } from "./section-header";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-b border-border">
      <div className={`${container} py-16 md:py-24`}>
        <SectionHeader
          id="about-title"
          label="about"
          title="About"
          aside={about.draft ? <Draft /> : null}
        />

        <div className="mt-10 grid gap-12 lg:grid-cols-2">
          <div className="flex max-w-xl flex-col gap-4 text-base leading-relaxed md:text-lg">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <ol aria-label="Timeline" className="border-l border-border font-mono text-xs">
            {about.timeline.map((item) => (
              <li
                key={item.what}
                className="relative grid gap-1 pb-8 pl-6 last:pb-0 sm:grid-cols-[5rem_1fr] sm:gap-4"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-px h-px w-3 bg-border"
                />
                <span className="text-muted">{item.when}</span>
                <span className="flex flex-col gap-1">
                  <span className="text-sm text-text">{item.what}</span>
                  <span className="text-muted">{item.where}</span>
                  <span className="text-muted">{item.detail}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
