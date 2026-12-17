"use client";

/**
 * Runs once during HTML parsing on a full page load (before first paint).
 * On the client it renders as inert text/plain, so React never re-runs it
 * and does not warn about rendering <script>.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
