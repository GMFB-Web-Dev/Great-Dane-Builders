import type { MetadataRoute } from "next";
import { pageSeo, siteUrl, type SitePath } from "@/lib/seo";

// Public photo URLs are stable across builds and hosting environments.
const pagePhotos: Partial<Record<SitePath, string[]>> = {
  "/": [
    "hero-home.jpg",
    "home-about-team.jpg",
    "gallery-fence.png",
    "gallery-kitchen.png",
    "hero-services.png",
    "gallery-window.png",
    "gallery-bathroom.png",
    "gallery-villa.jpg",
    "gallery-aerial.jpg",
  ],
  "/services": [
    "hero-services.png",
    "renovations.png",
    "outdoor-planter.jpg",
    "hero-contact-build.jpg",
    "gallery-bathroom.png",
  ],
  "/services/renovations": [
    "hero-renovations.png",
    "renovations.png",
    "villa.png",
    "alterations.jpg",
    "gallery-villa.jpg",
  ],
  "/about": ["hero-about.jpg", "meet-gdb-team.jpg"],
  "/contact": ["hero-contact-build.jpg"],
};

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(pageSeo) as SitePath[]).map((path) => ({
    url: siteUrl(path),
    images: pagePhotos[path]?.map((photo) => siteUrl(`/assets/${photo}`)),
  }));
}
