import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getSiteSettings } from "@/lib/content";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://unsignedpathway.com",
  ),
  title: {
    default: "Unsigned Pathway",
    template: "%s | Unsigned Pathway",
  },
  description:
    "Artist-led pathways creating real opportunities through music, creativity and community.",
  icons: {
    icon: "/brand/favicon.png",
    apple: "/brand/up-mark.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = getSiteSettings();
  const organisationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.siteName,
    url: settings.siteUrl,
    email: settings.email,
    logo: `${settings.siteUrl}/brand/unsigned-pathway-logo.png`,
    sameAs: [settings.instagram, settings.tiktok],
    areaServed: ["Scotland", "United Kingdom"],
  };

  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      className={`${dmSans.variable} ${instrumentSerif.variable}`}
    >
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <SiteHeader settings={settings} />
        <main id="main-content">{children}</main>
        <SiteFooter settings={settings} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationData) }}
        />
      </body>
    </html>
  );
}
