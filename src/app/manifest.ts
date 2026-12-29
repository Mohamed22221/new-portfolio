import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

/** Describes the site to phones and browsers when someone adds it to their home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: siteConfig.description,
    lang: "en",
    start_url: "/",
    scope: "/",
    display: "standalone",
    // Ivory: the splash screen, then the system bar above the top bar
    background_color: siteConfig.themeColors.light,
    theme_color: siteConfig.themeColors.light,
    categories: ["portfolio", "business"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      // Android cuts these to its own shape, so the mark leaves more room around it.
      {
        src: "/icons/icon-maskable-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    // A long press on the app icon
    shortcuts: [
      { name: "Projects", url: "/#projects" },
      { name: "Contact", url: "/#contact" },
    ],
    screenshots: [
      {
        src: "/images/install/home-narrow.jpg",
        sizes: "780x1688",
        type: "image/jpeg",
        form_factor: "narrow",
        label: "Home",
      },
      {
        src: "/images/install/projects-narrow.jpg",
        sizes: "780x1688",
        type: "image/jpeg",
        form_factor: "narrow",
        label: "Selected projects",
      },
      {
        src: "/images/install/home-wide.jpg",
        sizes: "1280x800",
        type: "image/jpeg",
        form_factor: "wide",
        label: "Home on a computer",
      },
    ],
  };
}
