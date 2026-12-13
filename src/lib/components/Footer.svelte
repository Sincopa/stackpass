<script lang="ts">
	import ArrowUpRight from 'phosphor-svelte/lib/ArrowUpRight';
	import Logo from './Logo.svelte';
</script>

<footer class="w-full bg-bg-footer">
	<div class="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-[88px] lg:pt-[54px] lg:pb-9">
		<!-- Desktop footer grid -->
		<div class="hidden grid-cols-12 gap-8 md:grid">
			<div class="col-span-5 flex flex-col gap-4">
				<a href="/" aria-label="Stackpass — на главную" class="w-fit transition-opacity hover:opacity-90">
					<Logo size="lg" />
				</a>
				<p class="text-[16px] leading-[20px] text-text-muted">
					Подписки и токены для ИИ
				</p>
			</div>

			<div class="col-span-2 flex flex-col gap-4">
				<span class="text-[16px] leading-[20px] text-text-muted">Каталог</span>
				<a href="/#subscriptions" class="text-[16px] leading-[20px] text-text-primary transition-colors hover:text-accent-link">
					Подписки
				</a>
				<a href="/#api-tokens" class="text-[16px] leading-[20px] text-text-primary transition-colors hover:text-accent-link">
					API-токены
				</a>
			</div>

			<div class="col-span-2 flex flex-col gap-4">
				<span class="text-[16px] leading-[20px] text-text-muted">Сервис</span>
				<a href="/blog" class="text-[16px] leading-[20px] text-text-primary transition-colors hover:text-accent-link">
					Блог
				</a>
				<a href="/help" class="text-[16px] leading-[20px] text-text-primary transition-colors hover:text-accent-link">
					Помощь
				</a>
			</div>

			<div class="col-span-3 flex flex-col gap-4">
				<span class="text-[16px] leading-[20px] text-text-muted">Документы</span>
				<a href="/terms" class="text-[16px] leading-[20px] text-text-primary transition-colors hover:text-accent-link">
					Условия использования
				</a>
				<a href="/privacy" class="text-[16px] leading-[20px] text-text-primary transition-colors hover:text-accent-link">
					Конфиденциальность
				</a>
			</div>
		</div>

		<!-- Mobile footer stack -->
		<div class="flex flex-col gap-5 md:hidden">
			<a href="/" aria-label="Stackpass — на главную" class="w-fit">
				<Logo size="sm" />
			</a>
			<nav aria-label="Навигация в подвале" class="flex flex-col gap-3.5 text-[16px]">
				<a href="/#subscriptions" class="text-text-primary transition-colors hover:text-accent-link">Подписки</a>
				<a href="/#api-tokens" class="text-text-primary transition-colors hover:text-accent-link">API-токены</a>
				<a href="/blog" class="text-text-primary transition-colors hover:text-accent-link">Блог</a>
				<a href="/help" class="text-text-primary transition-colors hover:text-accent-link">Помощь</a>
				<a href="/terms" class="text-text-primary transition-colors hover:text-accent-link">Условия использования</a>
				<a href="/privacy" class="text-text-primary transition-colors hover:text-accent-link">Конфиденциальность</a>
			</nav>
			<p class="pt-1 text-[14px] text-text-muted">© 2026 Stackpass</p>
		</div>

		<!-- Desktop bottom bar -->
		<div class="mt-14 hidden items-center justify-between border-t border-divider pt-7 md:flex">
			<p class="text-[14px] leading-[17px] text-text-muted">© 2026 Stackpass</p>
			<a
				href="/account"
				class="inline-flex items-center gap-2 text-[16px] leading-[20px] text-text-primary transition-colors hover:text-accent-link"
			>
				<span>Личный кабинет</span>
				<ArrowUpRight size={18} weight="regular" aria-hidden="true" />
			</a>
		</div>
	</div>
</footer>
