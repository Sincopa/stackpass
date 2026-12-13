<script lang="ts">
	import List from 'phosphor-svelte/lib/List';
	import User from 'phosphor-svelte/lib/User';
	import Logo from './Logo.svelte';
	import MobileMenu from './MobileMenu.svelte';

	interface Props {
		isAuthenticated?: boolean;
	}

	let { isAuthenticated = false }: Props = $props();
	let menuOpen = $state(false);

	const navLinks = [
		{ label: 'Подписки', href: '/#subscriptions' },
		{ label: 'API-токены', href: '/#api-tokens' },
		{ label: 'Блог', href: '/blog' },
		{ label: 'Помощь', href: '/help' }
	] as const;
</script>

<header class="relative z-30 h-[92px] w-full">
	<div class="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-[88px]">
		<a href="/" aria-label="Stackpass — на главную" class="transition-opacity hover:opacity-90">
			<Logo size="md" />
		</a>

		<nav aria-label="Основная навигация" class="hidden items-center gap-10 md:flex">
			{#each navLinks as link (link.href)}
				<a
					href={link.href}
					class="text-[16px] leading-[20px] font-medium text-text-primary transition-colors hover:text-accent-link"
				>
					{link.label}
				</a>
			{/each}
		</nav>

		<div class="flex items-center gap-2.5">
			<a
				href={isAuthenticated ? '/account' : '/login'}
				class="inline-flex h-11 items-center gap-2 rounded-full bg-surface-elevated px-5 text-[15px] leading-[19px] font-semibold text-text-primary transition-colors hover:bg-[#323232]"
			>
				<span>{isAuthenticated ? 'Кабинет' : 'Войти'}</span>
				<User size={16} weight="fill" class="hidden sm:inline-block" aria-hidden="true" />
			</a>

			<button
				type="button"
				onclick={() => (menuOpen = true)}
				aria-label="Открыть меню"
				aria-expanded={menuOpen}
				class="inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface-elevated text-text-primary transition-colors hover:bg-[#323232] md:hidden"
			>
				<List size={20} weight="regular" aria-hidden="true" />
			</button>
		</div>
	</div>
</header>

<MobileMenu bind:open={menuOpen} {isAuthenticated} />
