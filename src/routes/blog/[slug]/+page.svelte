<script lang="ts">
	import ArrowLeft from 'phosphor-svelte/lib/ArrowLeft';
	import { page } from '$app/state';
	import Seo from '$lib/components/Seo.svelte';
	import { buildAssetUrl, buildCanonicalUrl } from '$lib/seo';

	let { data } = $props();
	const PostContent = $derived(data.post.content);

	const articleJsonLd = $derived.by(() => {
		const homeUrl = buildCanonicalUrl('/', page.url.origin);
		const blogUrl = buildCanonicalUrl('/blog', page.url.origin);
		const articleUrl = buildCanonicalUrl(`/blog/${data.post.slug}`, page.url.origin);
		const coverUrl = buildAssetUrl(data.post.cover, page.url.origin);
		const logoUrl = buildAssetUrl('/icons/logoMark.svg', page.url.origin);

		return [
			{
				'@context': 'https://schema.org',
				'@type': 'BreadcrumbList',
				itemListElement: [
					{ '@type': 'ListItem', position: 1, name: 'Главная', item: homeUrl },
					{ '@type': 'ListItem', position: 2, name: 'Блог', item: blogUrl },
					{ '@type': 'ListItem', position: 3, name: data.post.title, item: articleUrl }
				]
			},
			{
				'@context': 'https://schema.org',
				'@type': 'BlogPosting',
				headline: data.post.title,
				description: data.post.description,
				image: coverUrl,
				datePublished: data.post.publishedAt,
				dateModified: data.post.publishedAt,
				inLanguage: 'ru-RU',
				articleSection: data.post.category,
				mainEntityOfPage: {
					'@type': 'WebPage',
					'@id': articleUrl
				},
				author: {
					'@type': 'Organization',
					name: 'Stackpass',
					url: homeUrl
				},
				publisher: {
					'@type': 'Organization',
					name: 'Stackpass',
					logo: {
						'@type': 'ImageObject',
						url: logoUrl
					}
				}
			}
		];
	});
</script>

<Seo
	title={data.post.title}
	description={data.post.description}
	path={`/blog/${data.post.slug}`}
	type="article"
	image={data.post.cover}
	imageAlt={data.post.title}
	publishedAt={data.post.publishedAt}
	section={data.post.category}
	jsonLd={articleJsonLd}
/>

<article class="mx-auto max-w-[1440px] px-5 pt-6 pb-24 sm:px-8 lg:px-[88px] lg:pt-10 lg:pb-28">
	<a
		href="/blog"
		class="inline-flex items-center gap-2.5 text-[16px] leading-[20px] font-medium text-text-muted transition-colors hover:text-text-primary"
	>
		<ArrowLeft size={18} weight="regular" aria-hidden="true" />
		<span>В магазин</span>
	</a>

	<div class="mx-auto mt-10 max-w-[928px] lg:mt-14">
		<div class="flex items-center gap-3 text-[17px] leading-[21px] font-medium text-accent-link">
			<a href="/blog" class="transition-opacity hover:opacity-80">Блог</a>
			<span class="opacity-60" aria-hidden="true">/</span>
			<span>{data.post.category}</span>
		</div>

		<h1
			class="font-display mt-5 text-[34px] leading-[42px] font-semibold tracking-[-0.04em] text-text-primary sm:text-[50px] sm:leading-[62px]"
		>
			{data.post.title}
		</h1>

		<div class="mt-9 overflow-hidden rounded-[26px] bg-surface">
			<img
				src={data.post.cover}
				alt={data.post.title}
				width="928"
				height="360"
				class="aspect-[928/360] w-full object-cover"
			/>
		</div>

		<div class="article-prose mt-12">
			<PostContent />
		</div>
	</div>
</article>
