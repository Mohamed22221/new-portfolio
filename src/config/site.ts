export const siteConfig = {
  name: "Mohamed Hamdy",
  role: "Senior Full-Stack Engineer",
  /** Shown in search results and under a shared link. */
  description:
    "Senior Full-Stack Engineer with 5+ years of experience building fast, real-time web apps with React, Next.js, TypeScript and Node.js. Open to full-time, remote and freelance work.",
  /** The top bar's colors, for the bars of the browser and the phone: ivory and `bar-dark`. */
  themeColors: { light: "#fffcf4", dark: "#4b4124" },
  links: {
    github: "https://github.com/Mohamed22221",
    linkedin: "https://www.linkedin.com/in/mohamed-al-asfar-94b992219/",
    email: "mailto:hamdymohame7@gmail.com",
    phone: "tel:+201094296267",
  },
} as const;

/**
 * The public address of the site, which shared links need to find their picture. Vercel provides its
 * own. Anywhere else, or for a custom domain, set NEXT_PUBLIC_SITE_URL.
 */
export function getSiteUrl() {
  const { NEXT_PUBLIC_SITE_URL, VERCEL_PROJECT_PRODUCTION_URL } = process.env;
  const url =
    NEXT_PUBLIC_SITE_URL ||
    (VERCEL_PROJECT_PRODUCTION_URL && `https://${VERCEL_PROJECT_PRODUCTION_URL}`);
  return url ? new URL(url) : undefined;
}
