<script lang="ts">
	import ArrowRight from 'phosphor-svelte/lib/ArrowRight';
	import { goto, invalidateAll } from '$app/navigation';
	import { authClient } from '$lib/auth-client';
	import Seo from '$lib/components/Seo.svelte';
	import { extractFieldErrors, loginSchema } from '$lib/validation/auth';

	let email = $state('');
	let password = $state('');
	let fieldErrors = $state<Record<string, string>>({});
	let formError = $state('');
	let submitting = $state(false);
	let resetHintVisible = $state(false);

	async function handleSubmit(event: SubmitEvent): Promise<void> {
		event.preventDefault();
		formError = '';
		fieldErrors = {};

		const parsed = loginSchema.safeParse({ email, password });
		if (!parsed.success) {
			fieldErrors = extractFieldErrors(parsed.error);
			return;
		}

		submitting = true;
		try {
			const result = await authClient.signIn.email({
				email: parsed.data.email,
				password: parsed.data.password
			});

			if (result.error) {
				formError =
					result.error.code === 'INVALID_EMAIL_OR_PASSWORD'
						? 'Неверная электронная почта или пароль'
						: result.error.message ?? 'Не удалось выполнить вход';
				return;
			}

			await invalidateAll();
			await goto('/account');
		} catch {
			formError = 'Сервис авторизации временно недоступен. Проверьте подключение к базе данных.';
		} finally {
			submitting = false;
		}
	}
</script>

<Seo
	title="Вход"
	description="Войдите в личный кабинет Stackpass для управления подписками на ИИ и ключами API."
	path="/login"
	noindex={true}
/>

<section class="mx-auto flex w-full max-w-[1440px] flex-1 items-center px-5 py-10 sm:px-8 lg:px-[88px] lg:py-16">
	<div class="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12">
		<div class="hidden justify-center lg:col-span-6 lg:flex">
			<img
				src="/images/heroShowcase.png"
				alt="Карточки подписок Claude Code, ChatGPT Plus и Google AI Pro"
				width="634"
				height="461"
				class="animate-float-slow w-full max-w-[600px] object-contain"
			/>
		</div>

		<div class="flex justify-center lg:col-span-6 lg:justify-end">
			<div class="card-border w-full max-w-[520px] rounded-[25px] bg-surface p-7 sm:p-10">
				<h1
					class="font-display text-[36px] leading-[44px] font-semibold tracking-[-0.04em] text-text-primary sm:text-[44px] sm:leading-[55px]"
				>
					Вход в Stackpass
				</h1>
				<p class="mt-2 text-[16px] leading-[21px] font-medium text-text-muted sm:text-[17px]">
					Управляйте подписками и ключами API.
				</p>

				<form onsubmit={handleSubmit} novalidate class="mt-8 space-y-5">
					<div>
						<label for="login-email" class="block text-[15px] leading-[19px] font-medium text-text-muted">
							Электронная почта
						</label>
						<input
							id="login-email"
							name="email"
							type="email"
							autocomplete="email"
							required
							bind:value={email}
							placeholder="alex@example.com"
							aria-invalid={Boolean(fieldErrors.email)}
							aria-describedby={fieldErrors.email ? 'login-email-error' : undefined}
							class="mt-2.5 h-14 w-full rounded-[14px] bg-surface-input px-4 text-[17px] font-medium text-text-primary placeholder:text-text-muted/50 focus:ring-2 focus:ring-accent-link/70 focus:outline-none"
						/>
						{#if fieldErrors.email}
							<p id="login-email-error" class="mt-2 text-[14px] text-[#ff8b8b]">
								{fieldErrors.email}
							</p>
						{/if}
					</div>

					<div>
						<label for="login-password" class="block text-[15px] leading-[19px] font-medium text-text-muted">
							Пароль
						</label>
						<input
							id="login-password"
							name="password"
							type="password"
							autocomplete="current-password"
							required
							bind:value={password}
							placeholder="••••••••••••"
							aria-invalid={Boolean(fieldErrors.password)}
							aria-describedby={fieldErrors.password ? 'login-password-error' : undefined}
							class="mt-2.5 h-14 w-full rounded-[14px] bg-surface-input px-4 text-[17px] font-medium text-text-primary placeholder:text-text-muted/50 focus:ring-2 focus:ring-accent-link/70 focus:outline-none"
						/>
						{#if fieldErrors.password}
							<p id="login-password-error" class="mt-2 text-[14px] text-[#ff8b8b]">
								{fieldErrors.password}
							</p>
						{/if}
					</div>

					<div>
						<button
							type="button"
							onclick={() => (resetHintVisible = !resetHintVisible)}
							class="text-[15px] leading-[19px] font-medium text-accent-link transition-opacity hover:opacity-80"
						>
							Забыли пароль?
						</button>
						{#if resetHintVisible}
							<p class="mt-2 text-[14px] leading-[20px] text-text-muted">
								Для сброса пароля обратитесь в раздел <a href="/help" class="text-accent-link underline">Помощь</a>.
							</p>
						{/if}
					</div>

					{#if formError}
						<div role="alert" class="rounded-[14px] border border-[#ff8b8b]/30 bg-[#ff8b8b]/10 px-4 py-3 text-[14px] text-[#ffb3b3]">
							{formError}
						</div>
					{/if}

					<button
						type="submit"
						disabled={submitting}
						class="bg-cta-gradient mt-2 inline-flex h-[58px] w-full items-center justify-center gap-2.5 rounded-[20px] text-[17px] leading-[21px] font-semibold text-text-ink transition-all duration-200 hover:brightness-[1.03] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
					>
						<span>{submitting ? 'Выполняется вход…' : 'Войти в кабинет'}</span>
						<ArrowRight size={20} weight="regular" aria-hidden="true" />
					</button>
				</form>

				<div class="mt-6 text-center">
					<a
						href="/register"
						class="inline-flex h-[46px] items-center justify-center text-[15px] leading-[19px] font-semibold text-text-primary transition-colors hover:text-accent-link"
					>
						Нет аккаунта? Зарегистрироваться
					</a>
				</div>
			</div>
		</div>
	</div>
</section>
