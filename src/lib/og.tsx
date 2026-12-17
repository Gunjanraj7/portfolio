import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/site.config";

/*
 * Link-preview images in the site's console style. Colours mirror
 * src/styles/tokens.css (next/og can't read CSS variables).
 */

export const ogSize = { width: 1200, height: 630 };

const c = {
  bg: "#0a0b0d",
  border: "#1f232a",
  text: "#e8eaed",
  muted: "#8b929c",
  accent: "#f5a524",
  online: "#3fb950",
  grid: "rgba(255,255,255,0.05)",
};

// Fonts never change, so read them once, synchronously, at module load.
// (An async fs read would stop the image from being prerendered.)
const fontDir = join(process.cwd(), "assets/og");
const sans500 = readFileSync(join(fontDir, "IBMPlexSans-Medium.woff"));
const mono400 = readFileSync(join(fontDir, "IBMPlexMono-Regular.woff"));
const mono500 = readFileSync(join(fontDir, "IBMPlexMono-Medium.woff"));

export function renderOg({
  label,
  title,
  subtitle,
  meta,
}: {
  label: string;
  /** One string, or one string per line. */
  title: string | string[];
  subtitle?: string;
  meta: string;
}) {
  const mono = { fontFamily: "Plex Mono", fontWeight: 400 } as const;
  const lines = Array.isArray(title) ? title : [title];
  const long = lines.join(" ").length > 24;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          backgroundColor: c.bg,
          color: c.text,
          fontFamily: "Plex Sans",
        }}
      >
        {/* 48px grid, fading out towards the bottom, as in the hero. */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage: `linear-gradient(to right, ${c.grid} 1px, transparent 1px), linear-gradient(to bottom, ${c.grid} 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage: `linear-gradient(to bottom, rgba(10,11,13,0) 0%, ${c.bg} 80%)`,
          }}
        />

        {/* Status bar */}
        <div
          style={{
            ...mono,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 64,
            padding: "0 64px",
            borderBottom: `1px solid ${c.border}`,
            fontSize: 22,
            color: c.muted,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: c.online }} />
            {`open to roles · ${site.location}`}
          </div>
          <div style={{ display: "flex", color: c.text }}>{site.name.toLowerCase()}</div>
        </div>

        {/* Main */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            flexGrow: 1,
            padding: "0 64px",
          }}
        >
          <div style={{ ...mono, fontWeight: 500, display: "flex", fontSize: 26, color: c.accent }}>
            {label}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 24,
              maxWidth: 1040,
              fontSize: long ? 68 : 96,
              fontWeight: 500,
              lineHeight: 1.06,
              letterSpacing: "-0.02em",
            }}
          >
            {lines.map((line) => (
              <div key={line} style={{ display: "flex" }}>
                {line}
              </div>
            ))}
          </div>
          {subtitle && (
            <div
              style={{
                display: "flex",
                marginTop: 28,
                maxWidth: 980,
                fontSize: 30,
                lineHeight: 1.35,
                color: c.muted,
              }}
            >
              {subtitle}
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            ...mono,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 76,
            padding: "0 64px",
            borderTop: `1px solid ${c.border}`,
            fontSize: 22,
            color: c.muted,
          }}
        >
          <div style={{ display: "flex", color: c.text }}>{`${site.name} · ${site.role}`}</div>
          <div style={{ display: "flex" }}>{meta}</div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Plex Sans", data: sans500, weight: 500, style: "normal" },
        { name: "Plex Mono", data: mono400, weight: 400, style: "normal" },
        { name: "Plex Mono", data: mono500, weight: 500, style: "normal" },
      ],
    },
  );
}
