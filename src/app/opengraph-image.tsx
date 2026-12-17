import { hero } from "@/content/home";
import { ogSize, renderOg } from "@/lib/og";
import { site } from "@/site.config";

export const alt = `${site.name}: ${hero.headline.join(" ")}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    label: hero.label,
    title: [...hero.headline],
    subtitle: hero.subline,
    meta: "portfolio",
  });
}
