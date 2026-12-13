<script lang="ts">
	import ArrowLeft from 'phosphor-svelte/lib/ArrowLeft';
	import { page } from '$app/state';
	import Seo from '$lib/components/Seo.svelte';
	import { buildCanonicalUrl } from '$lib/seo';

	let { data } = $props();

	const blogJsonLd = $derived.by(() => {
		const homeUrl = buildCanonicalUrl('/', page.url.origin);
		const blogUrl = buildCanonicalUrl('/blog', page.url.origin);

		return [
			{
				'@context': 'https://schema.org',
				'@type': 'BreadcrumbList',
				itemListElement: [
					{ '@type': 'ListItem', position: 1, name: 'Главная', item: homeUrl },
					{ '@type': 'ListItem', position: 2, name: 'Блог', item: blogUrl }
				]
			},
			{
				'@context': 'https://schema.org',
				'@type': 'Blog',
				name: 'Блог Stackpass',
				description: 'Инструкции, сравнения и практические советы по выбору ИИ-подписок и API-токенов.',
				url: blogUrl,
				inLanguage: 'ru-RU'
			}
		];
	});
</script>

<Seo
	title="Блог"
	description="Инструкции, сравнения и практические советы по выбору ИИ-подписок ChatGPT Plus, Claude Code, Google AI Pro и расчёту пакетов API-токенов."
	path="/blog"
	jsonLd={blogJsonLd}
/>

<div class="mx-auto max-w-[1440px] px-5 pt-6 pb-24 sm:px-8 lg:px-[88px] lg:pt-10 lg:pb-28">
	<a
		href="/"
		class="inline-flex items-center gap-2.5 text-[16px] leading-[20px] font-medium text-text-muted transition-colors hover:text-text-primary"
	>
		<ArrowLeft size={18} weight="regular" aria-hidden="true" />
		<span>В магазин</span>
	</a>

	<div class="mt-10">
		<h1
			class="font-display text-[42px] leading-[50px] font-semibold tracking-[-0.04em] text-text-primary sm:text-[56px] sm:leading-[68px]"
		>
			Блог
		</h1>
		<p class="mt-3 text-[18px] leading-[25px] text-text-muted sm:text-[21px] sm:leading-[28px]">
			Инструкции, сравнения и практические советы.
		</p>
	</div>

	<div class="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
		{#each data.posts as post (post.slug)}
			<a href="/blog/{post.slug}" class="group flex flex-col">
				<div class="overflow-hidden rounded-[22px] bg-surface">
					<img
						src={post.cover}
						alt={post.title}
						loading="lazy"
						width="408"
						height="218"
						class="aspect-[408/218] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
					/>
				</div>
				<span class="mt-4 text-[14px] leading-[18px] font-medium text-text-muted">
					{post.category}
				</span>
				<h2
					class="font-display mt-1.5 text-[21px] leading-[26px] font-semibold tracking-[-0.03em] text-text-primary transition-colors group-hover:text-accent-link"
				>
					{post.title}
				</h2>
			</a>
		{/each}
	</div>
</div>
