# Outstanding work

Delete entries entirely once they are completed.

## Phase 1 launch blockers

- Replace `contact@example.com` in `src/pages/contact.md` with the real contact email before public launch.
- Replace or remove the placeholder article at `src/content/notwithstanding/first-thread.md` before public launch.
- Purchase and configure `thebcc.ca` as the primary domain.
- Optionally purchase `thebcc.com` and redirect it to `thebcc.ca` for brand protection.
- Push the repo to GitHub.
- Connect Cloudflare Pages to the GitHub repo.
- Configure Cloudflare Pages:
  - Build command: `npx @11ty/eleventy`
  - Output directory: `_site`
  - Production branch: `main`
- Confirm the production site builds successfully on Cloudflare Pages.

## Phase 1 optional before launch

- Add the Cloudflare Web Analytics token to `src/_data/metadata.js` once available.
- If analytics are enabled, confirm the Cloudflare Web Analytics beacon appears only after the token is configured.

## Known dependency note

- `npm audit --omit=dev` reports moderate vulnerabilities through Eleventy's dependency chain: `@11ty/eleventy` → `gray-matter` → `js-yaml`.
- No upstream fix is currently available.
- Practical risk is low because Markdown/frontmatter is operator-controlled and not user-submitted.
- Recheck after future Eleventy updates.
