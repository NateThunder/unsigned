import type { Metadata } from "next";
import type { PageContent } from "./types";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://unsignedpathway.com";

export function pageMetadata(page: PageContent, pathname: string): Metadata {
  const canonical = new URL(pathname, baseUrl).toString();
  return {
    title: page.seoTitle,
    description: page.seoDescription,
    alternates: { canonical },
    openGraph: {
      title: page.seoTitle,
      description: page.seoDescription,
      url: canonical,
      siteName: "Unsigned Pathway",
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Unsigned Pathway",
        },
      ],
    },
  };
}
