import { Draft } from "@/components/todo";
import { container } from "@/components/ui/styles";
import { howIWork } from "@/content/home";
import { SectionHeader } from "./section-header";

export function HowIWork() {
  const last = howIWork.steps.length - 1;

  return (
    <section id="how-i-work" aria-labelledby="how-i-work-title" className="border-b border-border">
      <div className={`${container} py-16 md:py-24`}>
        <SectionHeader
          id="how-i-work-title"
          label="how_i_work"
          title="How I work"
          aside={howIWork.draft ? <Draft /> : null}
        />

        {/* gap-px over a border-coloured background draws the hairline grid. */}
        <ol className="mt-10 grid gap-px overflow-hidden rounded border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
          {howIWork.steps.map((step, i) => (
            <li key={step.n} className="bg-bg p-6">
              <p className="flex items-center justify-between font-mono text-xs text-muted">
                <span>{step.n}</span>
                {i < last && (
                  <span aria-hidden="true" className="hidden lg:inline">
                    →
                  </span>
                )}
              </p>
              <h3 className="mt-6 text-lg font-medium">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.line}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
