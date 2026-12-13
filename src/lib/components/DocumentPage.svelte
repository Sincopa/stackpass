<script lang="ts">
	import ArrowLeft from 'phosphor-svelte/lib/ArrowLeft';
	import { page } from '$app/state';
	import { buildCanonicalUrl } from '$lib/seo';
	import Seo from './Seo.svelte';

	export interface DocumentSection {
		heading: string;
		paragraphs: readonly string[];
	}

	interface Props {
		title: string;
		description: string;
		path: string;
		sections: readonly DocumentSection[];
		isFaq?: boolean;
	}

	let { title, description, path, sections, isFaq = false }: Props = $props();

	const jsonLd = $derived.by(() => {
		const homeUrl = buildCanonicalUrl('/', page.url.origin);
		const pageUrl = buildCanonicalUrl(path, page.url.origin);

		const schemas: Array<Record<string, unknown>> = [
			{
				'@context': 'https://schema.org',
				'@type': 'BreadcrumbList',
				itemListElement: [
					{ '@type': 'ListItem', position: 1, name: 'Главная', item: homeUrl },
					{ '@type': 'ListItem', position: 2, name: title, item: pageUrl }
				]
			}
		];

		if (isFaq) {
			schemas.push({
				'@context': 'https://schema.org',
				'@type': 'FAQPage',
				mainEntity: sections.map((section) => ({
					'@type': 'Question',
					name: section.heading,
					acceptedAnswer: {
						'@type': 'Answer',
						text: section.paragraphs.join(' ')
					}
				}))
			});
		} else {
			schemas.push({
				'@context': 'https://schema.org',
				'@type': 'WebPage',
				name: title,
				description,
				url: pageUrl,
				inLanguage: 'ru-RU'
			});
		}

		return schemas;
	});
</script>

<Seo {title} {description} {path} {jsonLd} />

<article class="mx-auto max-w-[1440px] px-5 pt-6 pb-28 sm:px-8 lg:px-[88px] lg:pt-10 lg:pb-36">
	<a
		href="/"
		class="inline-flex items-center gap-2.5 text-[16px] leading-[20px] font-medium text-text-muted transition-colors hover:text-text-primary"
	>
		<ArrowLeft size={18} weight="regular" aria-hidden="true" />
		<span>В магазин</span>
	</a>

	<div class="mx-auto mt-10 max-w-[928px] lg:mt-14">
		<div class="flex items-center gap-3 text-[17px] leading-[21px] font-medium text-accent-link">
			<span>Stackpass</span>
			<span class="opacity-60" aria-hidden="true">/</span>
			<span>Информация</span>
		</div>

		<h1
			class="font-display mt-5 text-[36px] leading-[44px] font-semibold tracking-[-0.04em] text-text-primary sm:text-[50px] sm:leading-[62px]"
		>
			{title}
		</h1>

		<div class="article-prose mt-12">
			{#each sections as section (section.heading)}
				<h2>{section.heading}</h2>
				{#each section.paragraphs as paragraph, index (index)}
					<p>{paragraph}</p>
				{/each}
			{/each}
		</div>
	</div>
</article>
