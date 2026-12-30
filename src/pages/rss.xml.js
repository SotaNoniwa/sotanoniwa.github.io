import rss from '@astrojs/rss';
import { getPosts, SITE } from '../posts';

export async function GET(context) {
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site,
    items: (await getPosts()).map((p) => ({
      title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/posts/${p.id}/`,
    })),
  });
}
