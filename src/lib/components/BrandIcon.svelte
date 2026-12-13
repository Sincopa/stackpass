<script lang="ts">
	import type { BrandIconKey } from '$lib/data/catalog';

	interface Props {
		icon: BrandIconKey;
		size?: number;
		invert?: boolean;
		class?: string;
	}

	let { icon, size = 43, invert = false, class: className = '' }: Props = $props();

	const srcMap: Record<BrandIconKey, string> = {
		openai: '/icons/openai.svg',
		claudeCode: '/icons/claudeCode.svg',
		gemini: '/icons/gemini.svg',
		claudeSonnet: '/icons/claudeSonnet.svg'
	};
</script>

<img
	src={srcMap[icon]}
	alt=""
	aria-hidden="true"
	width={size}
	height={size}
	style="width: {size}px; height: {size}px;"
	class="shrink-0 object-contain {invert ? 'invert' : ''} {className}"
/>
