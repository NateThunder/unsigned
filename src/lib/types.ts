export type ApplicationStatus = "open" | "paused" | "closed";
export type PathwayStatus = "open" | "paused" | "coming-soon";

export interface SiteSettings {
  siteName: string;
  siteUrl: string;
  email: string;
  instagram: string;
  tiktok: string;
  applicationStatus: ApplicationStatus;
  applicationStatusMessage: string;
  globalCtaLabel: string;
  globalCtaHref: string;
  footerStatement: string;
  companyNumber?: string;
}

export interface PageContent {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  image?: string;
}

export interface Pathway {
  slug: string;
  name: string;
  stage: string;
  status: PathwayStatus;
  eyebrow: string;
  summary: string;
  description: string;
  outcomes: string[];
  ctaLabel: string;
  ctaHref: string;
  visual: "performance" | "studio" | "crowd" | "community";
  image?: string;
}
