<script lang="ts">
	interface Props {
		size?: 'sm' | 'md' | 'lg';
	}

	let { size = 'md' }: Props = $props();

	const sizeClasses = {
		sm: { icon: 'h-7 w-7', text: 'text-[24px] leading-none' },
		md: { icon: 'h-9 w-9', text: 'text-[30px] leading-none' },
		lg: { icon: 'h-11 w-11', text: 'text-[36px] leading-none' }
	} as const;
</script>

<span class="inline-flex items-center gap-2.5 select-none">
	<img
		src="/icons/logoMark.svg"
		alt=""
		aria-hidden="true"
		class={sizeClasses[size].icon}
		width="36"
		height="36"
	/>
	<span
		class="font-display font-bold tracking-[-0.04em] text-text-primary {sizeClasses[size].text}"
	>
		Stackpass
	</span>
</span>
