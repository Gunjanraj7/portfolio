import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { CommandPalette } from "@/components/shell/command-palette";
import { SiteFooter } from "@/components/shell/site-footer";
import { SiteNav } from "@/components/shell/site-nav";
import { StatusBar } from "@/components/shell/status-bar";
import { Toaster } from "@/components/toast";
import { site } from "@/site.config";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const description =
  "Technical product management on a GxP pharma platform by day. Designing and building product interfaces by night.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description,
  openGraph: {
    type: "website",
    siteName: site.name,
    description,
  },
  twitter: { card: "summary_large_image" },
};

// The whole site must be static output. This also makes unknown case slugs
// a real 404: the page finishes rendering before any byte is sent.
export const ensureStatic = "navigation";

export const viewport: Viewport = {
  themeColor: "#0a0b0d",
  colorScheme: "dark",
};

// Sets data-os="mac" before first paint so the palette hint reads ⌘K on
// Apple devices and Ctrl K everywhere else, with no flash.
const detectOs = `(function(){try{var n=navigator,p=(n.userAgentData&&n.userAgentData.platform)||n.platform||"";if(/mac|iphone|ipad|ipod/i.test(p))document.documentElement.setAttribute("data-os","mac")}catch(_){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plexSans.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: detectOs }} />
        {/* Without JS, revealed items would stay hidden: show them as-is. */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body className="flex min-h-dvh flex-col bg-bg font-sans text-text">
        <a
          href="#main"
          className="sr-only rounded bg-accent text-sm font-medium text-bg focus:not-sr-only focus:fixed focus:top-1 focus:left-3 focus:z-50 focus:px-3 focus:py-1.5"
        >
          Skip to content
        </a>
        <StatusBar />
        <SiteNav />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
        <Toaster />
        <CommandPalette />
      </body>
    </html>
  );
}
