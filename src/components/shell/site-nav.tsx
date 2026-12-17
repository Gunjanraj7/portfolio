import Link from "next/link";
import { ExternalLink } from "@/components/external-link";
import { container, textLink } from "@/components/ui/styles";
import { navLinks, site } from "@/site.config";
import { MobileMenu } from "./mobile-menu";
import { PaletteButton } from "./palette-button";

export function SiteNav() {
  return (
    <header className="relative border-b border-border">
      <div className={`${container} flex h-14 items-center justify-between gap-6`}>
        <Link href="/" className="rounded font-medium text-text">
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={textLink}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <ExternalLink href={site.resume} className={textLink}>
                Resume
              </ExternalLink>
            </li>
            <li>
              <PaletteButton />
            </li>
          </ul>
        </nav>

        <MobileMenu />
      </div>
    </header>
  );
}
