# the bcc

Independent Canadian news and analysis, Ontario-focused and written for a general Canadian audience.

## Phase 1 stack

- Eleventy v3
- ESM config
- Markdown content
- Nunjucks layouts
- Vanilla CSS
- Cloudflare Pages

## Local development

```sh
npm install
npm run start
```

## Production build

```sh
npm run build
```

Cloudflare Pages settings:

- Build command: `npx @11ty/eleventy`
- Output directory: `_site`

## Article frontmatter

All articles should include:

```yaml
title: "Article headline"
date: 2026-01-01
updated: 2026-01-02 # optional
author: "the concerned canuck"
description: "Meta description, Open Graph summary, and RSS summary."
tags:
  - post
  - notwithstanding
slug: "article-slug"
section: "Notwithstanding"
```

## Adding a vertical

1. Create `src/content/[vertical]/`.
2. Use a matching tag in article frontmatter.
3. Add one collection in `eleventy.config.js`.
4. Add an archive page and feed if it should be public from launch.

## Secrets

Never commit `.env`, API keys, Supabase service-role keys, or Cloudflare tokens.
