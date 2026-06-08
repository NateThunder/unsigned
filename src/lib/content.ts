import fs from "node:fs";
import path from "node:path";
import type { PageContent, Pathway, SiteSettings } from "./types";

const contentRoot = path.join(process.cwd(), "content");

function readJson<T>(...segments: string[]): T {
  const filePath = path.join(contentRoot, ...segments);
  return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
}

export function getSiteSettings(): SiteSettings {
  return readJson<SiteSettings>("settings", "site.json");
}

export function getPage(slug: string): PageContent {
  return readJson<PageContent>("pages", `${slug}.json`);
}

export function getPathway(slug: string): Pathway {
  return readJson<Pathway>("pathways", `${slug}.json`);
}

export function getPathways(): Pathway[] {
  return ["sessions", "hub", "festival", "mentoring"].map(getPathway);
}
