"use client";

import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { copyText } from "@/components/copy-email-button";
import { showToast } from "@/components/toast";
import { publishedCases } from "@/content/cases";
import { site } from "@/site.config";
import { OPEN_PALETTE_EVENT } from "./palette-button";

/**
 * Word-prefix matching instead of cmdk's fuzzy default, which matched "copy"
 * against "case_02 … payments upi" letter by letter and ranked a case file
 * above Copy email. Every typed word must start a word in the item's value
 * or keywords; a value that starts with the whole query ranks first.
 */
const splitWords = (text: string) => text.toLowerCase().split(/[\s_\-·/]+/).filter(Boolean);

function filterCommands(value: string, search: string, keywords: string[] = []) {
  const query = search.trim().toLowerCase();
  if (!query) return 1;
  const words = splitWords([value, ...keywords].join(" "));
  const matches = splitWords(query).every((token) => words.some((word) => word.startsWith(token)));
  if (!matches) return 0;
  return value.toLowerCase().startsWith(query) ? 1 : 0.5;
}

const groupClass =
  "px-2 pb-2 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-muted";

function Item({
  value,
  keywords,
  hint,
  onSelect,
  children,
}: {
  value: string;
  keywords?: string[];
  hint?: string;
  onSelect: () => void;
  children: ReactNode;
}) {
  return (
    <Command.Item
      value={value}
      keywords={keywords}
      onSelect={onSelect}
      className="flex h-10 cursor-pointer items-center justify-between gap-4 rounded border-l-2 border-transparent px-3 text-sm text-muted data-[selected=true]:border-accent data-[selected=true]:bg-raised data-[selected=true]:text-text"
    >
      <span className="truncate">{children}</span>
      {hint && <span className="shrink-0 font-mono text-xs text-muted">{hint}</span>}
    </Command.Item>
  );
}

export function CommandPalette() {
  const [open, setOpenState] = useState(false);
  const openRef = useRef(false);
  // Radix returns focus to a Dialog.Trigger; this palette has none (it opens
  // from a shortcut or an event), so remember what had focus and restore it.
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const router = useRouter();

  const setOpen = useCallback((next: boolean) => {
    if (next === openRef.current) return;
    openRef.current = next;
    if (next) {
      returnFocusRef.current = document.activeElement as HTMLElement | null;
    } else {
      const el = returnFocusRef.current;
      // After Radix's own close handling, which runs on a zero timeout.
      setTimeout(() => {
        if (el && el.isConnected && el !== document.body) el.focus();
      }, 0);
    }
    setOpenState(next);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(!openRef.current);
      }
    };
    const onOpen = () => setOpen(true);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, [setOpen]);

  const run = (action: () => void) => {
    setOpen(false);
    action();
  };
  const openExternal = (url: string) => window.open(url, "_blank", "noopener,noreferrer");

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Command palette"
      filter={filterCommands}
      loop
      overlayClassName="palette-overlay fixed inset-0 z-50 bg-bg/80"
      contentClassName="palette-content fixed inset-x-4 top-[12vh] z-50 mx-auto max-w-lg overflow-hidden rounded border border-border bg-surface"
    >
      <div className="flex items-center gap-3 border-b border-border px-4">
        <span aria-hidden="true" className="font-mono text-xs text-accent">
          &gt;
        </span>
        <Command.Input
          placeholder="Type a command or search"
          className="h-12 w-full bg-transparent text-sm text-text outline-none placeholder:text-muted"
        />
      </div>

      <Command.List className="max-h-[min(24rem,60vh)] overflow-y-auto overscroll-contain py-1">
        <Command.Empty className="px-5 py-6 font-mono text-xs text-muted">
          no matching command
        </Command.Empty>

        <Command.Group heading="case files" className={groupClass}>
          {publishedCases.map((file) => (
            <Item
              key={file.slug}
              value={file.title ?? file.id}
              keywords={[file.id, "case file", ...file.tags]}
              hint={file.id}
              onSelect={() => run(() => router.push(`/cases/${file.slug}`))}
            >
              {file.title}
            </Item>
          ))}
        </Command.Group>

        <Command.Group heading="actions" className={groupClass}>
          <Item
            value="Copy email"
            keywords={["address", "mail", "contact"]}
            hint={site.email}
            onSelect={() =>
              run(async () => {
                const ok = await copyText(site.email);
                showToast(ok ? "Email copied" : `Copy failed. Email: ${site.email}`);
              })
            }
          >
            Copy email
          </Item>
          <Item
            value="Open resume"
            keywords={["cv", "pdf"]}
            hint="pdf ↗"
            onSelect={() => run(() => openExternal(site.resume))}
          >
            Open resume
          </Item>
          {site.linkedin && (
            <Item
              value="Open LinkedIn"
              keywords={["profile", "contact"]}
              hint="↗"
              onSelect={() => run(() => openExternal(site.linkedin as string))}
            >
              Open LinkedIn
            </Item>
          )}
          <Item
            value="Open GitHub"
            keywords={["code", "repos", "source"]}
            hint="↗"
            onSelect={() => run(() => openExternal(site.github))}
          >
            Open GitHub
          </Item>
          <Item
            value="Go home"
            keywords={["index", "start", "top"]}
            hint="/"
            onSelect={() => run(() => router.push("/"))}
          >
            Go home
          </Item>
        </Command.Group>
      </Command.List>

      <div
        aria-hidden="true"
        className="flex items-center gap-4 border-t border-border px-4 py-2.5 font-mono text-xs text-muted"
      >
        <span>↑↓ navigate</span>
        <span>↵ select</span>
        <span>esc close</span>
      </div>
    </Command.Dialog>
  );
}
