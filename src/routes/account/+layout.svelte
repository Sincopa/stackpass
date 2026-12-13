<script lang="ts">
	import ArrowUpRight from 'phosphor-svelte/lib/ArrowUpRight';
	import { goto, invalidateAll } from '$app/navigation';
	import { page } from '$app/state';
	import { authClient } from '$lib/auth-client';
	import Logo from '$lib/components/Logo.svelte';

	let { children, data } = $props();

	let signingOut = $state(false);

	const isApiKeys = $derived(page.url.pathname.startsWith('/account/api-keys'));
	const userInitial = $derived((data.profile.name || data.profile.email || 'A').charAt(0).toUpperCase());

	async function handleSignOut(): Promise<void> {
		if (!data.profile.authenticated) {
			await goto('/login');
			return;
		}
		signingOut = true;
		try {
			await authClient.signOut();
			await invalidateAll();
			await goto('/');
		} finally {
			signingOut = false;
		}
	}
</script>

<div class="bg-graphite-hero min-h-dvh">
	<!-- Account header -->
	<header class="border-b border-white/[0.06]">
		<div class="mx-auto flex min-h-[95px] max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-[72px]">
			<a href="/" aria-label="Stackpass — на главную" class="transition-opacity hover:opacity-90">
				<Logo size="md" />
			</a>

			<!-- Segmented tab navigation -->
			<nav
				aria-label="Разделы личного кабинета"
				class="order-3 flex w-full items-center rounded-[18px] bg-[#1a1c22] p-1 sm:order-2 sm:w-auto"
			>
				<a
					href="/account"
					aria-current={!isApiKeys ? 'page' : undefined}
					class="flex-1 rounded-[14px] px-6 py-2.5 text-center text-[15px] font-semibold transition-colors sm:min-w-[180px] {!isApiKeys
						? 'bg-text-primary text-text-ink'
						: 'text-text-muted hover:text-text-primary'}"
				>
					Мои покупки
				</a>
				<a
					href="/account/api-keys"
					aria-current={isApiKeys ? 'page' : undefined}
					class="flex-1 rounded-[14px] px-6 py-2.5 text-center text-[15px] font-semibold transition-colors sm:min-w-[180px] {isApiKeys
						? 'bg-text-primary text-text-ink'
						: 'text-text-muted hover:text-text-primary'}"
				>
					Ключи API
				</a>
			</nav>

			<div class="order-2 flex items-center gap-3.5 sm:order-3">
				<a
					href="/"
					class="hidden h-11 items-center gap-2 rounded-full bg-[#1e2028] px-5 text-[15px] font-semibold text-text-primary transition-colors hover:bg-[#2a2d38] md:inline-flex"
				>
					<span>В магазин</span>
					<ArrowUpRight size={16} weight="regular" aria-hidden="true" />
				</a>

				<span
					aria-hidden="true"
					class="inline-flex h-11 w-11 items-center justify-center rounded-full bg-text-primary text-[17px] font-bold text-text-ink"
				>
					{userInitial}
				</span>

				<button
					type="button"
					onclick={handleSignOut}
					disabled={signingOut}
					class="text-[15px] font-medium text-text-muted transition-colors hover:text-text-primary disabled:opacity-50"
				>
					{signingOut ? 'Выход…' : 'Выйти'}
				</button>
			</div>
		</div>
	</header>

	<main class="mx-auto max-w-[1440px] px-5 pt-10 pb-20 sm:px-8 lg:px-[72px] lg:pt-11">
		<!-- User heading row -->
		<div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
			<div>
				<h1
					class="font-display text-[36px] leading-[44px] font-semibold tracking-[-0.04em] text-text-primary sm:text-[44px] sm:leading-[55px]"
				>
					{data.profile.name}
				</h1>
				<p class="mt-1 text-[17px] leading-[21px] text-text-muted">{data.profile.email}</p>
			</div>

			<a
				href="/#subscriptions"
				class="inline-flex h-[54px] w-fit items-center gap-2.5 rounded-[18px] bg-text-primary px-6 text-[16px] font-semibold text-text-ink transition-opacity hover:opacity-90"
			>
				<span>Каталог подписок</span>
				<ArrowUpRight size={18} weight="regular" aria-hidden="true" />
			</a>
		</div>

		<div class="mt-10">
			{@render children()}
		</div>
	</main>
</div>
