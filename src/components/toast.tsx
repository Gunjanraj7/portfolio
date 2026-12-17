"use client";

import { useEffect, useState } from "react";
import { cx } from "@/lib/cx";

const TOAST_EVENT = "toast:show";
const VISIBLE_MS = 2000;

/** Show a short message, e.g. showToast("Email copied"). */
export function showToast(message: string) {
  window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: message }));
}

export function Toaster() {
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let hide: ReturnType<typeof setTimeout> | undefined;
    const onToast = (event: Event) => {
      clearTimeout(hide);
      setMessage((event as CustomEvent<string>).detail);
      setVisible(true);
      hide = setTimeout(() => setVisible(false), VISIBLE_MS);
    };
    window.addEventListener(TOAST_EVENT, onToast);
    return () => {
      window.removeEventListener(TOAST_EVENT, onToast);
      clearTimeout(hide);
    };
  }, []);

  return (
    // The live region is always mounted so screen readers announce changes.
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-5"
    >
      <p
        className={cx(
          "rounded border border-border bg-raised px-3 py-2 font-mono text-xs text-text transition duration-200 ease-out",
          visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
        )}
      >
        {visible ? message : ""}
      </p>
    </div>
  );
}
