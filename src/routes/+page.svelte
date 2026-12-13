<script lang="ts">
	import ArrowRight from 'phosphor-svelte/lib/ArrowRight';
	import ArrowUpRight from 'phosphor-svelte/lib/ArrowUpRight';
	import CaretDown from 'phosphor-svelte/lib/CaretDown';
	import CrownSimple from 'phosphor-svelte/lib/CrownSimple';
	import { page } from '$app/state';
	import { fly } from 'svelte/transition';
	import ProductCard from '$lib/components/ProductCard.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { getAllBlogPosts } from '$lib/data/blog';
	import { API_TOKENS, SUBSCRIPTIONS, type CatalogItem } from '$lib/data/catalog';
	import { buildAssetUrl, buildCanonicalUrl } from '$lib/seo';

	const blogPosts = getAllBlogPosts();

	const homeJsonLd = $derived.by(() => {
		const siteUrl = buildCanonicalUrl('/', page.url.origin);
		const logoUrl = buildAssetUrl('/icons/logoMark.svg', page.url.origin);
		const allProducts = [...SUBSCRIPTIONS, ...API_TOKENS];

		return [
			{
				'@context': 'https://schema.org',
				'@type': 'Organization',
				name: 'Stackpass',
				url: siteUrl,
				logo: logoUrl,
				description: 'Магазин подписок на ИИ-сервисы и пакетов API-токенов.'
			},
			{
				'@context': 'https://schema.org',
				'@type': 'WebSite',
				name: 'Stackpass',
				url: siteUrl,
				inLanguage: 'ru-RU'
			},
			{
				'@context': 'https://schema.org',
				'@type': 'ItemList',
				name: 'Подписки на ИИ и пакеты API-токенов Stackpass',
				itemListElement: allProducts.map((item, index) => ({
					'@type': 'ListItem',
					position: index + 1,
					item: {
						'@type': 'Product',
						name: item.name,
						description: item.description,
						brand: { '@type': 'Brand', name: item.provider },
						offers: {
							'@type': 'Offer',
							priceCurrency: 'RUB',
							price: item.priceRub,
							availability: 'https://schema.org/InStock',
							url: `${siteUrl}#${item.category === 'subscription' ? 'subscriptions' : 'api-tokens'}`
						}
					}
				}))
			}
		];
	});

	let selectedItem = $state<CatalogItem>(SUBSCRIPTIONS[0]);
	let selectorOpen = $state(false);
	let selectorRef = $state<HTMLDivElement | null>(null);

	function selectItem(item: CatalogItem): void {
		selectedItem = item;
		selectorOpen = false;
	}

	function handleWindowClick(event: MouseEvent): void {
		if (selectorOpen && selectorRef && !selectorRef.contains(event.target as Node)) {
			selectorOpen = false;
		}
	}

	function handleWindowKeydown(event: KeyboardEvent): void {
		if (event.key === 'Escape' && selectorOpen) {
			selectorOpen = false;
		}
	}
</script>

<svelte:window onclick={handleWindowClick} onkeydown={handleWindowKeydown} />

<Seo
	title="Stackpass"
	description="Подписки на ChatGPT Plus, Claude Code, Google AI Pro и пакеты API-токенов для GPT-4.1, Claude Sonnet 4 и Gemini 2.5 Pro. Быстрая активация и прозрачный контроль расхода."
	path="/"
	jsonLd={homeJsonLd}
/>

<!-- Hero section -->
<section class="bg-graphite-hero -mt-[92px] pt-[92px]">
	<div class="mx-auto max-w-[1440px] px-5 pt-6 pb-16 sm:px-8 lg:px-[88px] lg:pt-[52px] lg:pb-[104px]">
		<div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
			<!-- Hero showcase (appears above text on mobile, right column on desktop) -->
			<div class="order-1 flex justify-center lg:order-2 lg:col-span-6 lg:justify-end">
				<img
					src="/images/heroShowcase.png"
					alt="Карточки подписок Claude Code, ChatGPT Plus и Google AI Pro"
					width="686"
					height="499"
					fetchpriority="high"
					class="animate-float-slow w-full max-w-[360px] object-contain sm:max-w-[460px] lg:max-w-[640px]"
				/>
			</div>

			<!-- Hero copy & interactive selector -->
			<div class="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-6 lg:items-center">
				<div class="inline-flex items-center gap-2">
					<span
						class="bg-pro-gradient inline-flex h-6 items-center gap-1 rounded-full px-2.5 text-[14px] leading-none font-semibold text-text-ink"
					>
						<CrownSimple size={14} weight="fill" aria-hidden="true" />
						<span>PRO</span>
					</span>
					<span class="text-[16px] leading-[20px] font-medium text-text-primary">Stackpass</span>
				</div>

				<h1
					class="font-display mt-5 text-[40px] leading-[1.1] font-medium tracking-[-0.04em] text-text-primary sm:text-[52px] lg:text-[60px] lg:leading-[67px]"
				>
					Подписки на ИИ<br />
					<span class="font-semibold">и API-токены</span><span class="font-semibold text-[#666666]">.</span>
				</h1>

				<p class="mt-4 text-[17px] leading-[22px] text-text-secondary sm:text-[21px] sm:leading-[26px]">
					Выберите сервис для работы и учёбы
				</p>

				<!-- Interactive product selector -->
				<div bind:this={selectorRef} class="relative mt-9 w-full max-w-[520px] text-left">
					<button
						type="button"
						onclick={() => (selectorOpen = !selectorOpen)}
						aria-haspopup="listbox"
						aria-expanded={selectorOpen}
						class="card-border flex h-[86px] w-full items-center justify-between rounded-[27px] bg-surface px-6 text-left transition-colors hover:border-white/15 hover:bg-surface-hover sm:h-[90px]"
					>
						<div class="min-w-0">
							<div class="text-[19px] leading-[25px] font-semibold text-text-primary sm:text-[20px]">
								{selectedItem.name}
							</div>
							<div class="mt-0.5 text-[15px] leading-[20px] text-text-secondary sm:text-[16px]">
								{selectedItem.periodLabel}
							</div>
						</div>

						<div class="flex shrink-0 items-center gap-3">
							<span class="text-[20px] leading-[27px] font-semibold text-text-primary sm:text-[22px]">
								{selectedItem.priceShort}
							</span>
							<CaretDown
								size={20}
								weight="regular"
								class="text-text-secondary transition-transform duration-200 {selectorOpen ? 'rotate-180' : ''}"
								aria-hidden="true"
							/>
						</div>
					</button>

					{#if selectorOpen}
						<div
							transition:fly={{ y: -6, duration: 150 }}
							role="listbox"
							aria-label="Выбор подписки"
							class="card-border absolute top-[calc(100%+8px)] right-0 left-0 z-20 overflow-hidden rounded-[22px] bg-[#1a1a1a] p-2 shadow-2xl shadow-black/60"
						>
							{#each SUBSCRIPTIONS as item (item.id)}
								<button
									type="button"
									role="option"
									aria-selected={selectedItem.id === item.id}
									onclick={() => selectItem(item)}
									class="flex w-full items-center justify-between rounded-[16px] px-4 py-3 text-left transition-colors {selectedItem.id === item.id
										? 'bg-surface-elevated text-text-primary'
										: 'text-text-primary hover:bg-white/5'}"
								>
									<div>
										<div class="text-[16px] font-semibold">{item.name}</div>
										<div class="text-[13px] text-text-secondary">{item.periodLabel}</div>
									</div>
									<span class="text-[16px] font-semibold">{item.priceShort}</span>
								</button>
							{/each}
						</div>
					{/if}
				</div>

				<!-- Primary CTA -->
				<a
					href="/account"
					class="bg-cta-gradient mt-4 inline-flex h-[64px] w-full max-w-[520px] items-center justify-center gap-2.5 rounded-[21px] text-[17px] leading-[21px] font-semibold text-text-ink transition-all duration-200 hover:brightness-[1.03] active:scale-[0.99] sm:h-[68px]"
				>
					<span>Купить подписку</span>
					<ArrowRight size={20} weight="regular" aria-hidden="true" />
				</a>

				<!-- Quick anchor links -->
				<div class="mt-5 flex items-center justify-center gap-4 text-[16px] leading-[20px] font-medium text-[#c2c2c2]">
					<a href="#subscriptions" class="transition-colors hover:text-text-primary">Все подписки</a>
					<span class="h-4 w-px bg-[#555555]" aria-hidden="true"></span>
					<a href="#api-tokens" class="transition-colors hover:text-text-primary">API-токены</a>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Subscriptions section -->
<section id="subscriptions" class="scroll-mt-10">
	<div class="mx-auto max-w-[1440px] px-5 pt-8 pb-10 sm:px-8 lg:px-[88px] lg:pt-8 lg:pb-12">
		<h2
			class="font-display text-[36px] leading-[44px] font-semibold tracking-[-0.04em] text-text-primary sm:text-[47px] sm:leading-[58px]"
		>
			Подписки
		</h2>

		<div class="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
			{#each SUBSCRIPTIONS as item (item.id)}
				<ProductCard {item} href="/account" />
			{/each}
		</div>
	</div>
</section>

<!-- API Tokens section -->
<section id="api-tokens" class="scroll-mt-10">
	<div class="mx-auto max-w-[1440px] px-5 pt-10 pb-10 sm:px-8 lg:px-[88px] lg:pt-12 lg:pb-14">
		<h2
			class="font-display text-[36px] leading-[44px] font-semibold tracking-[-0.04em] text-text-primary sm:text-[47px] sm:leading-[58px]"
		>
			API-токены
		</h2>

		<div class="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
			{#each API_TOKENS as item (item.id)}
				<ProductCard {item} href="/account/api-keys" />
			{/each}
		</div>
	</div>
</section>

<!-- Blog section -->
<section aria-labelledby="home-blog-heading">
	<div class="mx-auto max-w-[1440px] px-5 pt-10 pb-20 sm:px-8 lg:px-[88px] lg:pt-14 lg:pb-24">
		<div class="flex items-center justify-between gap-4">
			<h2
				id="home-blog-heading"
				class="font-display text-[38px] leading-[46px] font-semibold tracking-[-0.04em] text-text-primary sm:text-[56px] sm:leading-[69px]"
			>
				Блог
			</h2>

			<a
				href="/blog"
				class="inline-flex h-11 items-center gap-2 rounded-full bg-surface-muted px-5 text-[15px] font-semibold text-text-primary transition-colors hover:bg-[#3f3f3c]"
			>
				<span>Все статьи</span>
				<ArrowUpRight size={16} weight="regular" aria-hidden="true" />
			</a>
		</div>

		<div class="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
			{#each blogPosts as post (post.slug)}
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
					<h3
						class="font-display mt-1.5 text-[21px] leading-[26px] font-semibold tracking-[-0.03em] text-text-primary transition-colors group-hover:text-accent-link"
					>
						{post.title}
					</h3>
				</a>
			{/each}
		</div>
	</div>
</section>
