import { container } from "@/components/ui/styles";
import { cases } from "@/content/cases";
import { CaseCard } from "./case-card";
import { RevealItem, RevealList } from "./reveal-list";
import { SectionHeader } from "./section-header";

export function CaseFiles() {
  return (
    <section id="case-files" aria-labelledby="case-files-title" className="border-b border-border">
      <div className={`${container} py-16 md:py-24`}>
        <SectionHeader
          id="case-files-title"
          label="case_files"
          title="Case files"
          aside={
            <p className="font-mono text-xs text-muted">
              {String(cases.length).padStart(2, "0")} files
            </p>
          }
        />
        <RevealList className="mt-10 flex flex-col gap-4">
          {cases.map((file) => (
            <RevealItem key={file.id}>
              <CaseCard file={file} />
            </RevealItem>
          ))}
        </RevealList>
      </div>
    </section>
  );
}
