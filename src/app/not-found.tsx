import type { Metadata } from "next";
import Link from "next/link";
import { buttonPrimary, container } from "@/components/ui/styles";
import { publishedCases } from "@/content/cases";

// No robots entry: Next.js adds <meta name="robots" content="noindex"> to
// every 404 itself, and setting it here printed the tag twice.
export const metadata: Metadata = {
  title: "Not found",
};

export default function NotFound() {
  return (
    <div className={`${container} py-24 md:py-32`}>
      <h1 className="font-mono text-sm text-accent">error 404 · case not found</h1>
      <p className="mt-6 max-w-xl text-2xl font-medium tracking-tight md:text-3xl">
        Nothing is filed at this address.
      </p>

      <p className="mt-10">
        <Link href="/" className={buttonPrimary}>
          Go home
        </Link>
      </p>

      <div className="mt-16 max-w-md">
        <p className="font-mono text-xs text-muted">or open a case file</p>
        <ul className="mt-3 rounded border border-border bg-surface">
          {publishedCases.map((file) => (
            <li key={file.slug} className="border-b border-border last:border-b-0">
              <Link
                href={`/cases/${file.slug}`}
                className="flex items-center justify-between gap-4 rounded px-4 py-3 text-sm text-text transition-colors duration-150 ease-out hover:bg-raised"
              >
                {file.title}
                <span className="font-mono text-xs text-muted">{file.id}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
