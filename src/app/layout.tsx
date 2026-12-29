import type { Metadata } from "next";

import { ThemeProvider } from "@/components/providers/theme-provider";
import { getSiteUrl, siteConfig } from "@/config/site";
import { anton, inter, spaceGrotesk } from "@/lib/fonts";

import "./globals.css";

const title = `${siteConfig.name} | ${siteConfig.role}`;

// The picture of a shared link is opengraph-image.jpg, next to this file.
export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title,
  description: siteConfig.description,
  authors: [{ name: siteConfig.name }],
  openGraph: {
    type: "profile",
    firstName: "Mohamed",
    lastName: "Hamdy",
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // next-themes sets data-theme before hydration, so the attribute differs from the server HTML.
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable} ${anton.variable} scroll-smooth motion-reduce:scroll-auto`}
    >
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
