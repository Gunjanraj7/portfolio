"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ExternalLink } from "@/components/external-link";
import { navLinks, site } from "@/site.config";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div ref={rootRef} className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-9 items-center rounded border border-border px-3 text-sm text-text"
      >
        {open ? "Close" : "Menu"}
      </button>

      <nav
        id={panelId}
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full z-30 border-b border-border bg-surface"
      >
        <ul className="mx-auto flex max-w-page flex-col px-5 py-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={close}
                className="flex h-11 items-center text-sm text-text"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <ExternalLink
              href={site.resume}
              onClick={close}
              className="flex h-11 items-center text-sm text-text"
            >
              Resume
            </ExternalLink>
          </li>
        </ul>
      </nav>
    </div>
  );
}
