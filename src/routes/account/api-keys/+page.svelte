<script lang="ts">
	import ArrowUpRight from 'phosphor-svelte/lib/ArrowUpRight';
	import Coins from 'phosphor-svelte/lib/Coins';
	import BrandIcon from '$lib/components/BrandIcon.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import TokenUsageChart from '$lib/components/TokenUsageChart.svelte';
	import type { BrandIconKey } from '$lib/data/catalog';

	interface ApiKeyPlaceholder {
		id: string;
		model: string;
		maskedKey: string;
		status: string;
		active: boolean;
		icon: BrandIconKey;
	}

	const keys: readonly ApiKeyPlaceholder[] = [
		{
			id: 'key-1',
			model: 'GPT-4.1',
			maskedKey: 'tk-•••• 4D8A',
			status: 'Активен',
			active: true,
			icon: 'openai'
		},
		{
			id: 'key-2',
			model: 'Claude Sonnet 4',
			maskedKey: 'tk-•••• 72EF',
			status: 'Исчерпан',
			active: false,
			icon: 'claudeSonnet'
		}
	];

	const usedPercent = 25.72;
	const radius = 78;
	const circumference = 2 * Math.PI * radius;
	const dashOffset = circumference * (1 - usedPercent / 100);
</script>

<Seo
	title="Ключи API"
	description="Баланс API-токенов, статистика расхода и список ключей доступа в личном кабинете Stackpass."
	path="/account/api-keys"
	noindex={true}
/>

<div class="grid grid-cols-1 gap-5 lg:grid-cols-2">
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

	<!-- Usage ring card -->
	<div class="card-border flex min-h-[266px] items-center justify-between gap-6 rounded-[24px] bg-surface p-7">
		<div class="flex flex-col justify-between">
			<p class="text-[19px] leading-[24px] font-medium text-text-muted">Использовано</p>
			<p
				class="font-display mt-3 text-[44px] leading-[54px] font-medium tracking-[-0.04em] text-text-primary sm:text-[54px] sm:leading-[67px]"
			>
				25,72 %
			</p>
			<p class="mt-4 text-[17px] leading-[22px] font-medium text-text-muted sm:text-[18px]">
				257 200 токенов за неделю
			</p>
		</div>

		<div class="relative hidden h-[185px] w-[185px] shrink-0 items-center justify-center sm:flex">
			<svg viewBox="0 0 185 185" class="h-full w-full -rotate-90" aria-hidden="true">
				<circle
					cx="92.5"
					cy="92.5"
					r={radius}
					fill="none"
					stroke="#2a2b32"
					stroke-width="18"
				/>
				<circle
					cx="92.5"
					cy="92.5"
					r={radius}
					fill="none"
					stroke="#e3def7"
					stroke-width="18"
					stroke-dasharray={circumference}
					stroke-dashoffset={dashOffset}
					stroke-linecap="butt"
				/>
			</svg>
			<Coins size={46} weight="fill" class="absolute text-text-primary" aria-hidden="true" />
		</div>
	</div>

	<!-- API Keys list card -->
	<div class="card-border flex min-h-[352px] flex-col justify-between rounded-[24px] bg-surface p-7">
		<div>
			<h2 class="font-display text-[26px] leading-[32px] font-semibold tracking-[-0.03em] text-text-primary">
				Мои ключи
			</h2>

			<div class="mt-5 divide-y divide-divider border-t border-divider">
				{#each keys as item (item.id)}
					<div class="flex items-center justify-between gap-4 py-4">
						<div class="flex items-center gap-3.5">
							<BrandIcon icon={item.icon} size={33} />
							<div>
								<p class="text-[19px] leading-[24px] font-semibold text-text-primary">{item.model}</p>
								<p class="mt-0.5 font-mono text-[14px] leading-[17px] font-medium text-text-muted">
									{item.maskedKey}
								</p>
							</div>
						</div>
						<span
							class="shrink-0 text-[18px] leading-[22px] font-medium {item.active
								? 'text-accent-lavender'
								: 'text-text-primary'}"
						>
							{item.status}
						</span>
					</div>
				{/each}
			</div>
		</div>

		<a
			href="/#api-tokens"
			class="mt-6 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-surface-bar text-[16px] font-semibold text-text-primary transition-colors hover:bg-[#353742]"
		>
			<span>Каталог моделей</span>
			<ArrowUpRight size={17} weight="regular" aria-hidden="true" />
		</a>
	</div>

	<!-- Weekly token usage chart -->
	<TokenUsageChart />
</div>
