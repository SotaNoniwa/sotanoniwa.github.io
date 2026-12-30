import { getCollection } from 'astro:content';

export const SITE = { title: 'Sota Noniwa', description: 'Notes on software, by Sota Noniwa.' };

// Drafts show in `npm run dev` but are left out of the published site.
export async function getPosts() {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
