import { defineConfig } from "tinacms";

const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

export default defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID || "",
  token: process.env.TINA_TOKEN || "",
  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "images",
      publicFolder: "public",
    },
  },
  schema: {
    collections: [
      {
        name: "siteSettings",
        label: "Site Settings",
        path: "content/settings",
        format: "json",
        match: { include: "site" },
        fields: [
          { type: "string", name: "siteName", label: "Site name", required: true },
          { type: "string", name: "siteUrl", label: "Site URL", required: true },
          { type: "string", name: "email", label: "Public email", required: true },
          { type: "string", name: "instagram", label: "Instagram URL" },
          { type: "string", name: "tiktok", label: "TikTok URL" },
          {
            type: "string",
            name: "applicationStatus",
            label: "Application status",
            required: true,
            options: [
              { value: "open", label: "Open" },
              { value: "paused", label: "Paused" },
              { value: "closed", label: "Closed" },
            ],
          },
          {
            type: "string",
            name: "applicationStatusMessage",
            label: "Application status message",
            ui: { component: "textarea" },
          },
          { type: "string", name: "globalCtaLabel", label: "Global CTA label" },
          { type: "string", name: "globalCtaHref", label: "Global CTA link" },
          {
            type: "string",
            name: "footerStatement",
            label: "Footer statement",
            ui: { component: "textarea" },
          },
          { type: "string", name: "companyNumber", label: "CIC company number" },
        ],
      },
      {
        name: "pages",
        label: "Pages",
        path: "content/pages",
        format: "json",
        fields: [
          { type: "string", name: "slug", label: "Slug", required: true },
          { type: "string", name: "eyebrow", label: "Eyebrow" },
          { type: "string", name: "title", label: "Page title", required: true },
          {
            type: "string",
            name: "description",
            label: "Introduction",
            required: true,
            ui: { component: "textarea" },
          },
          { type: "string", name: "seoTitle", label: "SEO title" },
          {
            type: "string",
            name: "seoDescription",
            label: "SEO description",
            ui: { component: "textarea" },
          },
          { type: "image", name: "image", label: "Main image" },
        ],
      },
      {
        name: "pathways",
        label: "Artist Pathways",
        path: "content/pathways",
        format: "json",
        fields: [
          { type: "string", name: "slug", label: "Slug", required: true },
          { type: "string", name: "name", label: "Name", required: true },
          { type: "string", name: "stage", label: "Stage", required: true },
          {
            type: "string",
            name: "status",
            label: "Status",
            required: true,
            options: [
              { value: "open", label: "Open" },
              { value: "paused", label: "Paused" },
              { value: "coming-soon", label: "Coming soon" },
            ],
          },
          { type: "string", name: "eyebrow", label: "Eyebrow" },
          {
            type: "string",
            name: "summary",
            label: "Summary",
            required: true,
            ui: { component: "textarea" },
          },
          {
            type: "string",
            name: "description",
            label: "Description",
            required: true,
            ui: { component: "textarea" },
          },
          {
            type: "string",
            name: "outcomes",
            label: "Outcomes",
            list: true,
          },
          { type: "string", name: "ctaLabel", label: "CTA label" },
          { type: "string", name: "ctaHref", label: "CTA link" },
          {
            type: "string",
            name: "visual",
            label: "Visual treatment",
            options: ["performance", "studio", "crowd", "community"],
          },
          { type: "image", name: "image", label: "Pathway image" },
        ],
      },
    ],
  },
});
