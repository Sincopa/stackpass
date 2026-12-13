<script lang="ts">
	import { page } from '$app/state';
	import { buildAssetUrl, buildCanonicalUrl } from '$lib/seo';

	type JsonLdValue = Record<string, unknown> | Array<Record<string, unknown>>;

	interface Props {
		title: string;
		description: string;
		path?: string;
		type?: 'website' | 'article';
		image?: string;
		imageAlt?: string;
		noindex?: boolean;
		publishedAt?: string;
		modifiedAt?: string;
		section?: string;
		jsonLd?: JsonLdValue;
	}

	let {
		title,
		description,
		path,
		type = 'website',
		image = '/images/heroShowcase.png',
		imageAlt = 'Stackpass — Подписки на ИИ и API-токены',
		noindex = false,
		publishedAt,
		modifiedAt,
		section,
		jsonLd
	}: Props = $props();

	const fullTitle = $derived(
		title === 'Stackpass' ? 'Stackpass — Подписки на ИИ и API-токены' : `${title} — Stackpass`
	);

	const canonicalUrl = $derived(buildCanonicalUrl(path ?? page.url.pathname, page.url.origin));
	const ogImageUrl = $derived(buildAssetUrl(image, page.url.origin));
	const robotsContent = $derived(
		noindex
			? 'noindex, nofollow'
			: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
	);

	const serializedJsonLd = $derived(
		jsonLd ? JSON.stringify(jsonLd).replace(/</g, '\\u003c') : null
	);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<meta name="robots" content={robotsContent} />
	<link rel="canonical" href={canonicalUrl} />

	<meta property="og:type" content={type} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={ogImageUrl} />
	<meta property="og:image:alt" content={imageAlt} />
	<meta property="og:site_name" content="Stackpass" />
	<meta property="og:locale" content="ru_RU" />

	{#if type === 'article' && publishedAt}
		<meta property="article:published_time" content={publishedAt} />
	{/if}
	{#if type === 'article' && (modifiedAt ?? publishedAt)}
		<meta property="article:modified_time" content={modifiedAt ?? publishedAt} />
	{/if}
	{#if type === 'article' && section}
		<meta property="article:section" content={section} />
	{/if}

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={ogImageUrl} />

	{#if serializedJsonLd}
		{@html `<script type="application/ld+json">${serializedJsonLd}</script>`}
	{/if}
</svelte:head>
