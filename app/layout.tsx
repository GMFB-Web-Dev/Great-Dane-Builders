import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import favicon from "@/public/assets/optimized/favicon-32.png";
import appleIcon from "@/public/assets/optimized/favicon-180.png";
import { siteName, siteOrigin } from "@/lib/seo";

const googleTagManagerId = "GTM-MHD8SVGQ";
const tagManagerEnabled = (process.env.VERCEL_ENV ?? process.env.NODE_ENV) === "production";

const montserrat = Montserrat({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: siteName,
  metadataBase: new URL(siteOrigin),
  robots: process.env.VERCEL_ENV === "preview"
    ? { index: false, follow: true }
    : { "max-image-preview": "large" },
  icons: {
    icon: [{ url: favicon.src, type: "image/png", sizes: "32x32" }],
    shortcut: favicon.src,
    apple: appleIcon.src,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-NZ"
      className={`${montserrat.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {tagManagerEnabled && (
          <>
            <noscript>
              <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${googleTagManagerId}`}
                title="Google Tag Manager"
                width={0}
                height={0}
                hidden
              />
            </noscript>
            <Script id="google-tag-manager" strategy="afterInteractive">
              {`
                (() => {
                  window.dataLayer = window.dataLayer || [];
                  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

                  const containerScript = document.createElement("script");
                  containerScript.async = true;
                  containerScript.src = "https://www.googletagmanager.com/gtm.js?id=${googleTagManagerId}";
                  document.head.appendChild(containerScript);
                })();
              `}
            </Script>
          </>
        )}
        {children}
      </body>
    </html>
  );
}
