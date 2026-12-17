"use client";

/** Event the command palette (phase 4) listens for. */
export const OPEN_PALETTE_EVENT = "palette:open";

export function PaletteButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
      aria-keyshortcuts="Control+K Meta+K"
      className="inline-flex h-8 items-center rounded border border-border px-2 font-mono text-xs text-muted transition-colors duration-150 ease-out hover:border-faint hover:text-text"
    >
      {/* The name keeps the visible keys in it (WCAG 2.5.3), so a voice user
          can say "click Ctrl K". */}
      <span className="sr-only">Open command palette </span>
      {/* data-os="mac" is set on <html> before paint, so no flash or mismatch. */}
      <span className="mac:hidden">Ctrl K</span>
      <span className="hidden mac:inline">⌘K</span>
    </button>
  );
}
