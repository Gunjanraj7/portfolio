import { site } from "@/site.config";
import { IstClock } from "./ist-clock";

export function StatusBar() {
  return (
    <aside
      aria-label="Status"
      className="sticky top-0 z-40 h-(--statusbar-height) border-b border-border bg-bg font-mono text-xs text-muted"
    >
      <div className="mx-auto flex h-full max-w-page items-center justify-between gap-4 px-5 md:px-8">
        <p className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full bg-online"
          />
          <span className="sr-only sm:not-sr-only">
            open to roles · {site.location}
          </span>
        </p>

        <div className="flex items-center gap-4">
          <IstClock className="tabular-nums text-text" />
          <p className="hidden sm:block">
            currently building: <span className="text-text">{site.currentlyBuilding}</span>
          </p>
        </div>
      </div>
    </aside>
  );
}
