import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseHeader } from "@/components/case/case-header";
import { CasePager } from "@/components/case/case-pager";
import { CaseToc } from "@/components/case/case-toc";
import { LiveLinks } from "@/components/case/live-links";
import { container } from "@/components/ui/styles";
import { getCase, publishedCases } from "@/content/cases";
import { site } from "@/site.config";

export function generateStaticParams() {
  return publishedCases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/cases/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const file = getCase(slug);
  if (!file) return {};

  const title = `${file.title} · ${file.id}`;
  const description = file.summary ?? undefined;
  return {
    title,
    description,
    // Page-level openGraph replaces the root one, so restate siteName.
    openGraph: { type: "article", siteName: site.name, title, description },
  };
}

export default async function CasePage({ params }: PageProps<"/cases/[slug]">) {
  const { slug } = await params;
  const file = getCase(slug);
  if (!file) notFound();

  const { default: Body } = await import(`@/content/cases/${slug}.mdx`);

  return (
    <article>
      <CaseHeader file={file} />

      <div className={`${container} grid gap-12 py-12 md:py-16 lg:grid-cols-[11rem_1fr] lg:gap-16`}>
        <aside className="hidden lg:block">
          <CaseToc />
        </aside>
        <div className="min-w-0 max-w-3xl">
          <Body components={{ LiveLinks: () => <LiveLinks file={file} /> }} />
        </div>
      </div>

      <CasePager slug={slug} />
    </article>
  );
}
