import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { SERIES_IDS } from './series';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      series: z.enum(SERIES_IDS).optional(),
      chapter: z.number().int().positive().optional(),
    })
    .refine((d) => (d.series === undefined) === (d.chapter === undefined), {
      message: 'Set both `series` and `chapter`, or neither.',
    }),
});

export const collections = { posts };
