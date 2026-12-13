import { env } from '$env/dynamic/public';

/**
 * Resolves the canonical site origin from `PUBLIC_SITE_URL`, falling back to
 * the current request origin when unset.
 *
 * @param fallbackOrigin - Origin from SvelteKit's `url.origin`.
 * @returns Normalized origin without a trailing slash.
 */
export function resolveSiteOrigin(fallbackOrigin: string): string {
	const configured = env.PUBLIC_SITE_URL?.trim();
	const raw = configured && /^https?:\/\//i.test(configured) ? configured : fallbackOrigin;
	return raw.replace(/\/+$/, '');
}

/**
 * Builds a normalized absolute canonical URL without query parameters or
 * redundant trailing slashes.
 *
 * @param path - Route pathname (e.g. `/blog/subscription-or-api`).
 * @param fallbackOrigin - Origin from SvelteKit's `url.origin`.
 * @returns Absolute canonical URL string.
 */
export function buildCanonicalUrl(path: string, fallbackOrigin: string): string {
	const origin = resolveSiteOrigin(fallbackOrigin);
	const cleanPath = path.split('?')[0]?.split('#')[0] ?? '/';
	if (cleanPath === '/' || cleanPath === '') {
		return `${origin}/`;
	}
	return `${origin}${cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`}`.replace(/\/+$/, '');
}

/**
 * Resolves a site-relative asset path into an absolute URL for OpenGraph and JSON-LD.
 *
 * @param assetPath - Site-relative or absolute image URL.
 * @param fallbackOrigin - Origin from SvelteKit's `url.origin`.
 * @returns Absolute asset URL string.
 */
export function buildAssetUrl(assetPath: string, fallbackOrigin: string): string {
	if (/^https?:\/\//i.test(assetPath)) {
		return assetPath;
	}
	const origin = resolveSiteOrigin(fallbackOrigin);
	return `${origin}${assetPath.startsWith('/') ? assetPath : `/${assetPath}`}`;
}
