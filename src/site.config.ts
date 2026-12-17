/**
 * Everything personal lives here. A `null` value renders as a visible
 * [TODO: ...] marker on the site until it is filled in.
 */

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Gunjan",
  role: "product-minded builder",
  location: "bengaluru",
  url: productionHost ? `https://${productionHost}` : "http://localhost:3000",

  email: "gunjanrajloky19@gmail.com",
  linkedin: "https://www.linkedin.com/in/gunjanraj-kottewal" as string | null,
  github: "https://github.com/Gunjanraj7",

  resume: "/resume.pdf",
  currentlyBuilding: "case_03",
} as const;

export const navLinks = [
  { label: "Case files", href: "/#case-files" },
  { label: "How I work", href: "/#how-i-work" },
  { label: "About", href: "/#about" },
] as const;
