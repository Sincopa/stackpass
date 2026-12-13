<script lang="ts">
	import ArrowUpRight from 'phosphor-svelte/lib/ArrowUpRight';
	import BrandIcon from '$lib/components/BrandIcon.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import TokenUsageChart from '$lib/components/TokenUsageChart.svelte';
	import type { BrandIconKey } from '$lib/data/catalog';

	interface OrderHistoryItem {
		id: string;
		name: string;
		date: string;
		price: string;
		icon: BrandIconKey;
	}

	const orders: readonly OrderHistoryItem[] = [
		{ id: 'ord-1', name: 'ChatGPT Plus', date: '14 дек 2026', price: '2 490 ₽', icon: 'openai' },
		{ id: 'ord-2', name: 'GPT-4.1', date: '10 дек 2026', price: '490 ₽', icon: 'openai' },
		{ id: 'ord-3', name: 'Claude Sonnet 4', date: '2 дек 2026', price: '790 ₽', icon: 'claudeSonnet' }
	];
</script>

<Seo
	title="Мои покупки"
	description="Активные подписки на ИИ, баланс токенов и история заказов в личном кабинете Stackpass."
	path="/account"
	noindex={true}
/>

<div class="grid grid-cols-1 gap-5 lg:grid-cols-2">
	<!-- Active subscription card -->
	<div class="card-border flex min-h-[266px] items-center justify-between gap-6 rounded-[24px] bg-surface p-7">
		<div class="flex h-full flex-col justify-between">
			<div>
				<p class="text-[15px] leading-[19px] font-medium text-text-muted">Активная подписка</p>
				<h2
					class="font-display mt-3 text-[34px] leading-[42px] font-semibold tracking-[-0.04em] text-text-primary sm:text-[40px] sm:leading-[48px]"
				>
					ChatGPT Plus
				</h2>
				<p class="mt-2 text-[16px] leading-[20px] text-text-muted">До 14 января 2027</p>
			</div>

			<a
				href="/#subscriptions"
				class="bg-cta-gradient mt-6 inline-flex h-11 w-fit items-center gap-2 rounded-full px-6 text-[15px] font-semibold text-text-ink transition-all hover:brightness-[1.03]"
			>
				<span>Продлить</span>
				<ArrowUpRight size={16} weight="regular" aria-hidden="true" />
			</a>
		</div>

		<div class="hidden shrink-0 sm:block">
			<BrandIcon icon="openai" size={118} />
		</div>
	</div>

	<!-- Token balance gradient card -->
	<div class="bg-cta-gradient flex min-h-[266px] flex-col justify-between rounded-[24px] p-7 text-text-ink">
		<div class="flex items-center justify-between gap-4">
			<div class="flex items-center gap-2.5">
				<BrandIcon icon="openai" size={27} invert />
				<span class="text-[19px] leading-[24px] font-semibold">GPT-4.1</span>
			</div>
			<span class="text-[15px] leading-[19px] font-medium text-[#293549]">Баланс токенов</span>
		</div>

		<div class="mt-4">
			<p class="font-display text-[44px] leading-[54px] font-medium tracking-[-0.04em] sm:text-[57px] sm:leading-[71px]">
				742 800
			</p>
			<div class="mt-4 h-[5px] w-full overflow-hidden rounded-full bg-[#cad9ec]">
				<div class="h-full w-[74.28%] rounded-full bg-[#1d2e4a]"></div>
			</div>
		</div>

		<div class="mt-6 flex items-center justify-between gap-4">
			<span class="text-[16px] leading-[20px] font-medium text-[#1f3246]">из 1 000 000</span>
			<a
				href="/#api-tokens"
				class="inline-flex h-11 items-center justify-center rounded-full bg-text-ink px-6 text-[15px] font-semibold text-text-primary transition-opacity hover:opacity-90"
			>
				Купить токены
			</a>
		</div>
	</div>

	<!-- Order history card -->
	<div class="card-border flex min-h-[352px] flex-col rounded-[24px] bg-surface p-7">
		<h2 class="font-display text-[26px] leading-[32px] font-semibold tracking-[-0.03em] text-text-primary">
			История заказов
		</h2>

		<div class="mt-5 divide-y divide-divider border-t border-divider">
			{#each orders as order (order.id)}
				<div class="flex items-center justify-between gap-4 py-4">
					<div class="flex items-center gap-3.5">
						<BrandIcon icon={order.icon} size={33} />
						<div>
							<p class="text-[19px] leading-[24px] font-semibold text-text-primary">{order.name}</p>
							<p class="mt-0.5 text-[14px] leading-[17px] font-medium text-text-muted">{order.date}</p>
						</div>
					</div>
					<span class="shrink-0 text-[18px] leading-[22px] font-medium text-text-primary">
						{order.price}
					</span>
				</div>
			{/each}
		</div>
	</div>

	<!-- Weekly token usage chart -->
	<TokenUsageChart />
</div>
