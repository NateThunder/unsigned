# Unsigned Pathway

Production Next.js website for Unsigned Pathway, with Git-backed TinaCMS content
and AJAX Netlify Forms.

## Local development

Requirements:

- Node.js 22
- pnpm 11

```bash
corepack enable
pnpm install
cp .env.example .env.local
pnpm dev
```

Use `pnpm cms:dev` when Tina's visual editing interface is required.

## Environment variables

Create `.env.local` from `.env.example`:

- `NEXT_PUBLIC_TINA_CLIENT_ID`: Tina Cloud project client ID.
- `TINA_TOKEN`: Tina Cloud read-only content token.
- `GITHUB_BRANCH`: content branch, normally `main`.
- `NEXT_PUBLIC_SITE_URL`: canonical production origin without a trailing slash.

Content is stored in `content/`. Tina schemas are defined in
`tina/config.ts`. Connect the project to the user-owned GitHub repository in
Tina Cloud and configure saves to commit directly to `main`.

## Quality checks

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm exec playwright install chromium
pnpm test:e2e
pnpm build
pnpm cms:build
```

The Playwright suite covers public routes, desktop and mobile navigation,
Netlify form serialization, and key WCAG checks.

## Netlify deployment

1. Import the GitHub repository into Netlify.
2. Keep the build command from `netlify.toml`: `corepack pnpm build`.
3. Keep the publish directory as `.next`; Netlify's Next.js adapter handles the
   runtime automatically.
4. For a public-only deploy, Tina environment variables are not required. To
   enable Tina's admin build, add the Tina environment variables in Netlify and
   switch the build command to `corepack pnpm cms:build`.
5. Deploy once and confirm that all five forms appear under **Forms**:
   `artist-application`, `access-enquiry`, `partnership-enquiry`, `contact`,
   and `newsletter`.
6. Add form notification emails for `hello@unsignedpathway.com`.
7. Set `unsignedpathway.com` as the primary domain. The included redirect sends
   `www.unsignedpathway.com` to the root domain.

Netlify discovers the code-managed field definitions in
`public/__forms.html`. Keep those names aligned with `ManagedForm.tsx`; Tina
editors cannot change them.

## Content and launch checks

- Application availability and guidance are controlled in
  `content/settings/site.json`.
- The privacy and accessibility pages are drafts and require organisational
  approval before launch.
- Confirm the company number and all contact/social details before production.
- Configure Netlify's form spam controls and test each notification.
- Run a final Lighthouse check against the deployed URL for performance,
  accessibility, best practices, and SEO.
