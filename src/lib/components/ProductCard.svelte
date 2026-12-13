<script lang="ts">
	import ArrowUpRight from 'phosphor-svelte/lib/ArrowUpRight';
	import type { CatalogItem } from '$lib/data/catalog';
	import BrandIcon from './BrandIcon.svelte';

	interface Props {
		item: CatalogItem;
		href?: string;
	}

	let { item, href = '/account' }: Props = $props();
</script>

<a
	{href}
	class="group card-border flex h-[175px] flex-col justify-between rounded-[28px] bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/15 hover:bg-surface-hover"
>
	<div class="flex items-start justify-between gap-3">
		<div class="flex items-start gap-4">
			<BrandIcon icon={item.icon} size={43} />
			<div class="min-w-0">
				<h3 class="font-display text-[23px] leading-[29px] font-semibold tracking-[-0.03em] text-text-primary">
					{item.name}
				</h3>
				<p class="mt-0.5 text-[16px] leading-[20px] text-text-secondary">
					{item.priceLabel}
				</p>
			</div>
		</div>

		<span
			class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-pill text-text-primary transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#343434]"
			aria-hidden="true"
		>
			<ArrowUpRight size={18} weight="regular" />
		</span>
	</div>

	<div>
		<div class="mb-5 h-px w-full bg-divider-card"></div>
		<p class="text-[16px] leading-[20px] text-[#c4c4c4]">
			{item.description}
		</p>
	</div>
</a>
