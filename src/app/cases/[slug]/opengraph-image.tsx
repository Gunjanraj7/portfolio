import { notFound } from "next/navigation";
import { getCase, publishedCases } from "@/content/cases";
import { ogSize, renderOg } from "@/lib/og";
import { site } from "@/site.config";

export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return publishedCases.map((c) => ({ slug: c.slug }));
}

export async function generateImageMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const file = getCase(slug);
  return [
    {
      id: "card",
      size: ogSize,
      contentType,
      alt: file ? `${file.id}: ${file.title}, a case file by ${site.name}` : site.name,
    },
  ];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const file = getCase(slug);
  if (!file) notFound();

  return renderOg({
    label: `${file.id} · status: ${file.status}`,
    title: file.title,
    subtitle: file.summary ?? undefined,
    meta: "case file",
  });
}
