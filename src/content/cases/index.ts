/**
 * Case file index: the single source for the home page cards, the case
 * page header and brief table, prev/next links and (phase 4) the command
 * palette. The case body lives in `<slug>.mdx` next to this file.
 * A `null` renders as a visible [TODO: ...] marker.
 */

export type CaseStatus = "shipped" | "in progress";

export type CaseFile = {
  id: string;
  /** null = no case page yet; the card shows "in progress" instead of a link. */
  slug: string | null;
  title: string | null;
  status: CaseStatus;
  summary: string | null;
  tags: string[];
  /** Brief table on the case page. */
  role?: string;
  timeline?: string;
  stack?: string[];
  live?: string;
  repo?: string;
  /** Mini-PRD preview on the home card. `draft: true` shows [DRAFT: review]. */
  prd: { problem: string; users: string; decision: string; draft?: boolean } | null;
};

export const cases: CaseFile[] = [
  {
    id: "case_01",
    slug: "veritrail",
    title: "Veritrail",
    status: "shipped",
    summary:
      "UX case study and interactive prototype for regulated lab record approvals.",
    tags: ["pharma", "approvals", "audit trail", "prototype"],
    role: "Solo designer and front-end developer",
    timeline: "Self-initiated, December 2026",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Radix UI", "Zustand", "Motion", "jsdiff"],
    live: "https://veritrail-ux.vercel.app",
    repo: "https://github.com/Gunjanraj7/veritrail",
    prd: {
      draft: true,
      problem: "Reviewers re-read whole records to find what changed between versions.",
      users: "Lab scientists, QA reviewers and auditors (proto-personas, not research).",
      decision: "Show only the changed fields, beside the request and the reason for the change.",
    },
  },
  {
    id: "case_02",
    slug: "tap-to-paid",
    title: "Tap to Paid",
    status: "shipped",
    summary:
      "A scroll-driven explainer of what happens in the few seconds after you pay ₹20 by UPI.",
    tags: ["payments", "upi", "explainer"],
    role: "Design and front-end engineering",
    timeline: "December 2026",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion", "Radix UI", "SVG"],
    live: "https://tap-to-paid.vercel.app",
    repo: "https://github.com/Gunjanraj7/tap-to-paid",
    prd: {
      draft: true,
      problem: "UPI is used by everyone and understood by few. The answers sit in documents written for banks.",
      users: "Everyday UPI users arriving from a shared link, on a phone.",
      decision: "No unverified statistic, even as a hook. Every claim traces to NPCI or RBI.",
    },
  },
  {
    id: "case_03",
    slug: null,
    title: null,
    status: "in progress",
    summary: null,
    tags: [],
    prd: null,
  },
];

export const caseCounts = {
  shipped: cases.filter((c) => c.status === "shipped").length,
  inProgress: cases.filter((c) => c.status === "in progress").length,
};

/** Cases that have a page, in index order. */
export const publishedCases = cases.filter(
  (c): c is CaseFile & { slug: string; title: string } =>
    c.slug !== null && c.title !== null,
);

export function getCase(slug: string) {
  return publishedCases.find((c) => c.slug === slug);
}

export function getNeighbours(slug: string) {
  const i = publishedCases.findIndex((c) => c.slug === slug);
  return {
    prev: i > 0 ? publishedCases[i - 1] : undefined,
    next: i >= 0 && i < publishedCases.length - 1 ? publishedCases[i + 1] : undefined,
  };
}

/** Fixed section order for every case file. The TOC and headings read this. */
export const caseSections = [
  { id: "problem", label: "Problem" },
  { id: "users", label: "Users" },
  { id: "key-decisions", label: "Key decisions" },
  { id: "what-shipped", label: "What shipped" },
  { id: "whats-next", label: "What I'd do next" },
] as const;

export type CaseSectionId = (typeof caseSections)[number]["id"];
