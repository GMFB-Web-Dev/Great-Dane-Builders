import type { Metadata } from "next";

export const siteName = "Great Dane Builders";
export const siteOrigin = "https://www.gdb.co.nz";

export const pageSeo = {
  "/": {
    title: "Auckland Builders & Home Renovations",
    description: "Great Dane Builders renovates and extends homes across Auckland, restores villas and bungalows, and manages new builds and outdoor living projects.",
  },
  "/services": {
    title: "Building Services in Auckland",
    description: "Explore Great Dane Builders’ Auckland services, from home renovations and outdoor living to new home construction and project management.",
  },
  "/services/renovations": {
    title: "Auckland Home Renovations & Additions",
    description: "Plan an Auckland home renovation, extension or alteration with Great Dane Builders. We also specialise in restoring character villas and bungalows.",
  },
  "/about": {
    title: "About Our Auckland Building Team",
    description: "Meet Dane and Pat, the team behind Great Dane Builders, and learn how they manage residential building and renovations across Auckland.",
  },
  "/contact": {
    title: "Contact Our Auckland Building Team",
    description: "Contact Great Dane Builders to discuss your Auckland renovation, extension, outdoor living project or new build. Call us or send an enquiry online.",
  },
  "/privacy": {
    title: "Privacy Policy",
    description: "Learn how Great Dane Builders collects and uses information you share when you enquire about a building project or contact our team.",
  },
};

export type SitePath = keyof typeof pageSeo;

export function siteUrl(path: string): string {
  return new URL(path, siteOrigin).href;
}

const shareImage = {
  url: siteUrl("/assets/optimized/gdb-share.jpg"),
  width: 1200,
  height: 630,
  alt: "Finished timber deck beside a weatherboard home",
};

export function pageMetadata(path: SitePath): Metadata {
  const page = pageSeo[path];
  const title = `${page.title} | ${siteName}`;
  const url = siteUrl(path);

  return {
    title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_NZ",
      siteName,
      title,
      description: page.description,
      url,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: page.description,
      images: [shareImage],
    },
  };
}
