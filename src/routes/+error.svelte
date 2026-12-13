<script lang="ts">
	import ArrowLeft from 'phosphor-svelte/lib/ArrowLeft';
	import { page } from '$app/state';
	import Seo from '$lib/components/Seo.svelte';
</script>

<Seo
	title={String(page.status)}
	description="Запрошенная страница не найдена."
	path={page.url.pathname}
	noindex={true}
/>

<section class="mx-auto flex max-w-[1440px] flex-col items-center justify-center px-5 py-28 text-center sm:px-8">
	<p class="text-[17px] font-medium text-accent-link">Ошибка {page.status}</p>
	<h1 class="font-display mt-3 text-[42px] leading-[50px] font-semibold tracking-[-0.04em] text-text-primary sm:text-[56px]">
		{page.status === 404 ? 'Страница не найдена' : 'Что-то пошло не так'}
	</h1>
	<p class="mt-4 max-w-md text-[18px] text-text-muted">
		{page.error?.message ?? 'Проверьте адрес или вернитесь на главную страницу магазина.'}
	</p>
	<a
		href="/"
		class="bg-cta-gradient mt-8 inline-flex h-14 items-center gap-2.5 rounded-[18px] px-7 text-[16px] font-semibold text-text-ink transition-all hover:brightness-[1.03]"
	>
		<ArrowLeft size={18} weight="regular" aria-hidden="true" />
		<span>На главную</span>
	</a>
</section>
