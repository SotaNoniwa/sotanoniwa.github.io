---
title: Hello, world
description: Why I started this blog, and how to write a post in it.
date: 2026-12-30
tags: [meta]
---

This is the first post. Edit it or replace it with your own.

## Writing a post

Add a Markdown file to `src/content/posts/`. The file name becomes the URL.

```ts
function greet(name: string): string {
  return `Hello, ${name}!`;
}
```

> Set `draft: true` to keep a post off the published site while you work on it.

| Field | Purpose |
| --- | --- |
| `title` | Heading and page title |
| `description` | Shown in the post list and RSS |
| `tags` | Lowercase words, such as `typescript` |
