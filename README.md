# sotanoniwa.github.io

Technical blog built with [Astro](https://astro.build). Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev      # preview at http://localhost:4321
npm run build    # production build into dist/
```

## New post

Create `src/content/posts/my-post.md`:

```md
---
title: My post
description: One sentence about it.
date: 2027-01-01
tags: [typescript]
draft: false
---
```

## Series

Add `series` and `chapter` to a post's frontmatter. Readers get the list of chapters and previous/next links.

```md
series: database-internals
chapter: 2
```

To start a new series, add it to `src/series.ts`.

## Deploy

In the repo on GitHub, set Settings > Pages > Source to **GitHub Actions**.
Every push to `master` then publishes the site.
