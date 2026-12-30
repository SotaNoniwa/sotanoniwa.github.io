import { getCollection } from 'astro:content';
import type { SeriesId } from './series';

export const SITE = { title: 'Sota Noniwa', description: 'Notes on software, by Sota Noniwa.' };

// Drafts show in `npm run dev` but are left out of the published site.
export async function getPosts() {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// The posts of one series, Chapter 1 first.
export async function getSeriesPosts(series: SeriesId) {
  const posts = (await getPosts())
    .filter((p) => p.data.series === series)
    .sort((a, b) => a.data.chapter! - b.data.chapter!);
  posts.forEach((p, i) => {
    if (p.data.chapter === posts[i - 1]?.data.chapter) throw new Error(`${series} has two posts with chapter ${p.data.chapter}`);
  });
  return posts;
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
