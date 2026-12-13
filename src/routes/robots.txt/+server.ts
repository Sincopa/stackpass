import { resolveSiteOrigin } from '$lib/seo';
import type { RequestHandler } from './$types';

/**
 * Serves a dynamic `robots.txt` pointing crawlers to the canonical XML sitemap
 * while excluding authentication, account, and API routes from indexing.
 */
export const GET: RequestHandler = ({ url }) => {
	const origin = resolveSiteOrigin(url.origin);
	const body = [
		'User-agent: *',
		'Allow: /',
		'Disallow: /account',
		'Disallow: /api/',
		'Disallow: /login',
		'Disallow: /register',
		'',
		`Sitemap: ${origin}/sitemap.xml`,
		''
	].join('\n');

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
