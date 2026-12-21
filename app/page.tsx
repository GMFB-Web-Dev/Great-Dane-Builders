import { AboutPreview, Credentials, Values } from "@/components/sections";
import { ContactForm, ContactIntro } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Gallery, ServicesCarousel, Testimonials } from "@/components/carousels";
import { Hero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { photos } from "@/lib/image-assets";
import { pageMetadata, pageSeo, siteName, siteUrl } from "@/lib/seo";
import { contact, services } from "@/lib/site-data";

export const metadata = pageMetadata("/");

const homeUrl = siteUrl("/");
const businessId = `${homeUrl}#business`;
const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${homeUrl}#website`,
      name: siteName,
      alternateName: "GDB",
      url: homeUrl,
      inLanguage: "en-NZ",
      publisher: { "@id": businessId },
    },
    {
      "@type": "Organization",
      "@id": businessId,
      name: siteName,
      legalName: "Great Dane Builders Limited",
      url: homeUrl,
      description: pageSeo["/"].description,
      logo: siteUrl("/assets/optimized/favicon-180.png"),
      telephone: contact.phoneHref.slice("tel:".length),
      email: contact.email,
      areaServed: { "@type": "AdministrativeArea", name: contact.mapLabel },
      sameAs: [contact.facebook, contact.instagram],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Residential building services",
        itemListElement: services.map(({ title, href }) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: title, url: siteUrl(href) },
        })),
      },
    },
  ],
};

export default function Home() {
  return (
    <main>
      <Hero image={photos.heroHome} imagePosition="center 60%" title="Restoring The Past. Building The Future." text="Your home should work for you. We renovate, extend and create indoor and outdoor spaces that suit your everyday life, managing the build from start to finish." />
      <AboutPreview />
      <Reveal><ServicesCarousel /></Reveal>
      <Credentials />
      <Reveal><Gallery /></Reveal>
      <Values />
      <Reveal><Testimonials /></Reveal>
      <Reveal><ContactIntro /></Reveal>
      <Reveal><ContactForm /></Reveal>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData).replace(/</g, "\\u003c") }}
      />
    </main>
  );
}
