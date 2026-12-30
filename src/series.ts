// Every series on the blog. A post joins one with `series` and `chapter` in its frontmatter.
export const SERIES = {
  'database-internals': {
    title: 'Database Internals',
    description: 'My takeaways from the book Database Internals by Alex Petrov.',
  },
} as const;

export type SeriesId = keyof typeof SERIES;
export const SERIES_IDS = Object.keys(SERIES) as [SeriesId, ...SeriesId[]];
