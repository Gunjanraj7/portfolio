"use client";

import { useEffect, useState } from "react";
import { caseSections } from "@/content/cases";
import { cx } from "@/lib/cx";

/** Sticky contents for the case page. Highlights the section being read. */
export function CaseToc() {
  const [active, setActive] = useState<string>(caseSections[0].id);

  useEffect(() => {
    const sections = caseSections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      // The current section is the last one whose top has passed 30% of the viewport.
      const line = window.innerHeight * 0.3;
      let current = sections[0].id;
      for (const el of sections) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) current = sections[sections.length - 1].id;
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <nav aria-label="On this page" className="sticky top-16">
      <p className="font-mono text-xs text-muted">contents</p>
      <ol className="mt-4 border-l border-border">
        {caseSections.map((section, i) => {
          const isActive = active === section.id;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cx(
                  "-ml-px block border-l-2 py-1.5 pl-4 font-mono text-xs transition-colors duration-150 ease-out",
                  isActive
                    ? "border-accent text-text"
                    : "border-transparent text-muted hover:text-text",
                )}
              >
                <span className="mr-2">{String(i + 1).padStart(2, "0")}</span>
                {section.label.toLowerCase()}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
