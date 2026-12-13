import { getAllBlogPosts } from '$lib/data/blog';
import { buildCanonicalUrl } from '$lib/seo';
import type { RequestHandler } from './$types';

interface SitemapEntry {
	path: string;
	lastmod: string;
	changefreq: 'daily' | 'weekly' | 'monthly';
	priority: string;
}

const STATIC_ENTRIES: readonly SitemapEntry[] = [
	{ path: '/', lastmod: '2026-12-14', changefreq: 'daily', priority: '1.0' },
	{ path: '/blog', lastmod: '2026-12-14', changefreq: 'weekly', priority: '0.8' },
	{ path: '/help', lastmod: '2026-12-14', changefreq: 'monthly', priority: '0.6' },
	{ path: '/terms', lastmod: '2026-12-14', changefreq: 'monthly', priority: '0.4' },
	{ path: '/privacy', lastmod: '2026-12-14', changefreq: 'monthly', priority: '0.4' }
];

/**
 * Generates an XML sitemap covering all indexable storefront, blog, and document routes
 * using normalized absolute canonical URLs.
 */
export const GET: RequestHandler = ({ url }) => {
	const blogEntries: SitemapEntry[] = getAllBlogPosts().map((post) => ({
		path: `/blog/${post.slug}`,
		lastmod: post.publishedAt,
		changefreq: 'monthly',
		priority: '0.7'
	}));

	const entries = [...STATIC_ENTRIES, ...blogEntries];

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
	.map(
		(entry) => `  <url>
    <loc>${buildCanonicalUrl(entry.path, url.origin)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
	)
	.join('\n')}
</urlset>`;

	return new Response(body, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
