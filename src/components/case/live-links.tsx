import { ExternalLink } from "@/components/external-link";
import { Todo } from "@/components/todo";
import { buttonOutline, buttonPrimary } from "@/components/ui/styles";
import type { CaseFile } from "@/content/cases";

/** The live link (and repo) for "What shipped". Bound to the case by the page. */
export function LiveLinks({ file }: { file: CaseFile }) {
  return (
    <p className="mt-8 flex flex-wrap gap-3">
      {file.live ? (
        <ExternalLink href={file.live} className={buttonPrimary}>
          Open the live site
        </ExternalLink>
      ) : (
        <Todo>live url</Todo>
      )}
      {file.repo && (
        <ExternalLink href={file.repo} className={buttonOutline}>
          Read the code
        </ExternalLink>
      )}
    </p>
  );
}
