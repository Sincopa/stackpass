<script lang="ts">
	import ArrowUpRight from 'phosphor-svelte/lib/ArrowUpRight';
	import User from 'phosphor-svelte/lib/User';
	import X from 'phosphor-svelte/lib/X';
	import { fade } from 'svelte/transition';
	import Logo from './Logo.svelte';

	interface Props {
		open: boolean;
		isAuthenticated?: boolean;
	}

	let { open = $bindable(false), isAuthenticated = false }: Props = $props();

	const items = [
		{ label: 'Подписки', href: '/#subscriptions' },
		{ label: 'API-токены', href: '/#api-tokens' },
		{ label: 'Блог', href: '/blog' },
		{ label: 'Помощь', href: '/help' },
		{ label: 'Личный кабинет', href: '/account' }
	] as const;

	function closeMenu(): void {
		open = false;
	}

	function handleKeydown(event: KeyboardEvent): void {
		if (event.key === 'Escape' && open) {
			closeMenu();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
	<div
		transition:fade={{ duration: 180 }}
		role="dialog"
		aria-modal="true"
		aria-label="Мобильное меню"
		class="fixed inset-0 z-50 flex flex-col justify-between bg-bg-primary px-5 pt-5 pb-10 md:hidden"
	>
		<div>
			<div class="flex items-center justify-between pb-6">
				<a href="/" onclick={closeMenu} aria-label="Stackpass — на главную">
					<Logo size="sm" />
				</a>
				<button
					type="button"
					onclick={closeMenu}
					aria-label="Закрыть меню"
					class="inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface-elevated text-text-primary transition-colors hover:bg-[#323232]"
				>
					<X size={20} weight="regular" aria-hidden="true" />
				</button>
			</div>

			<nav aria-label="Мобильная навигация" class="border-t border-divider">
				{#each items as item (item.href)}
					<a
						href={item.href}
						onclick={closeMenu}
						class="flex items-center justify-between border-b border-divider py-5 font-display text-[28px] leading-[34px] font-medium tracking-[-0.03em] text-text-primary transition-colors hover:text-accent-link"
					>
						<span>{item.label}</span>
						<ArrowUpRight size={22} weight="regular" class="text-text-secondary" aria-hidden="true" />
					</a>
				{/each}
			</nav>

			<a
				href={isAuthenticated ? '/account' : '/login'}
				onclick={closeMenu}
				class="bg-cta-gradient mt-8 flex h-[60px] w-full items-center justify-center gap-2.5 rounded-[20px] text-[17px] font-semibold text-text-ink transition-transform active:scale-[0.99]"
			>
				<span>{isAuthenticated ? 'Личный кабинет' : 'Войти'}</span>
				<User size={18} weight="fill" aria-hidden="true" />
			</a>
		</div>

		<div class="flex flex-col gap-3 pt-6">
			<a href="/terms" onclick={closeMenu} class="text-[16px] text-text-muted transition-colors hover:text-text-primary">
				Условия использования
			</a>
			<a href="/privacy" onclick={closeMenu} class="text-[16px] text-text-muted transition-colors hover:text-text-primary">
				Конфиденциальность
			</a>
		</div>
	</div>
{/if}
