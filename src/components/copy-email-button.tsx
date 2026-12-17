"use client";

import { useEffect, useState } from "react";
import { showToast } from "@/components/toast";
import { cx } from "@/lib/cx";

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Clipboard API is missing on insecure origins (e.g. a phone on LAN).
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

export function CopyEmailButton({
  email,
  className,
}: {
  email: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const reset = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(reset);
  }, [copied]);

  const onClick = async () => {
    if (await copyText(email)) {
      setCopied(true);
      showToast("Email copied");
    } else {
      showToast(`Copy failed. Email: ${email}`);
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={cx(
        "inline-flex h-8 min-w-16 items-center justify-center rounded border border-border px-2.5 font-mono text-xs transition-colors duration-150 ease-out hover:border-faint",
        copied ? "text-accent" : "text-muted hover:text-text",
        className,
      )}
    >
      {copied ? "Copied" : "Copy"}
      <span className="sr-only"> email address</span>
    </button>
  );
}
