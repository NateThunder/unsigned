import type { MetadataRoute } from "next";
import { getPathways } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://unsignedpathway.com";
  const routes = [
    "",
    "/about",
    "/artists",
    "/access-programme",
    "/partnership",
    "/apply",
    "/faq",
    "/contact",
    "/privacy",
    "/accessibility",
    ...getPathways().map((pathway) => `/artists/${pathway.slug}`),
  ];
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date("2026-06-08"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/apply" ? 0.9 : 0.7,
  }));
}
