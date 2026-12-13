<script lang="ts">
	interface DailyUsage {
		day: string;
		tokens: number;
		heightPx: number;
		highlight?: boolean;
	}

	const usageData: readonly DailyUsage[] = [
		{ day: '8', tokens: 0, heightPx: 3 },
		{ day: '9', tokens: 0, heightPx: 3 },
		{ day: '10', tokens: 32100, heightPx: 51 },
		{ day: '11', tokens: 47400, heightPx: 75 },
		{ day: '12', tokens: 69800, heightPx: 110 },
		{ day: '13', tokens: 36900, heightPx: 58 },
		{ day: '14', tokens: 71000, heightPx: 112, highlight: true }
	];
</script>

<div class="card-border flex min-h-[352px] flex-col justify-between rounded-[24px] bg-surface p-7">
	<div>
		<h2 class="font-display text-[26px] leading-[32px] font-semibold tracking-[-0.03em] text-text-primary">
			Расход токенов
		</h2>
		<p class="mt-1.5 text-[15px] leading-[19px] font-medium text-text-muted">8–14 декабря</p>
		<p class="font-display mt-4 text-[38px] leading-[47px] font-semibold tracking-[-0.03em] text-text-primary">
			257 200
		</p>
	</div>

	<div class="mt-6 grid grid-cols-7 items-end gap-2 sm:gap-4" aria-label="Расход токенов по дням с 8 по 14 декабря">
		{#each usageData as bar (bar.day)}
			<div class="flex flex-col items-center gap-2.5">
				<div
					title="{bar.day} декабря: {bar.tokens.toLocaleString('ru-RU')} токенов"
					style="height: {bar.heightPx}px;"
					class="w-full max-w-[54px] transition-opacity duration-200 hover:opacity-90 {bar.tokens === 0
						? 'rounded-full bg-[#52524e]'
						: bar.highlight
							? 'rounded-[7px] bg-accent-lavender'
							: 'rounded-[7px] bg-[#969893]'}"
				></div>
				<span class="text-[14px] leading-[17px] font-medium {bar.highlight ? 'text-text-primary' : 'text-text-muted'}">
					{bar.day}
				</span>
			</div>
		{/each}
	</div>
</div>
