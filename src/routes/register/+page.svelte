<script lang="ts">
	import ArrowRight from 'phosphor-svelte/lib/ArrowRight';
	import { goto, invalidateAll } from '$app/navigation';
	import { authClient } from '$lib/auth-client';
	import Seo from '$lib/components/Seo.svelte';
	import { extractFieldErrors, registerSchema } from '$lib/validation/auth';

	let email = $state('');
	let password = $state('');
	let fieldErrors = $state<Record<string, string>>({});
	let formError = $state('');
	let submitting = $state(false);

	function deriveDisplayName(emailAddress: string): string {
		const localPart = emailAddress.split('@')[0] ?? 'Пользователь';
		const cleaned = localPart.replace(/[._-]+/g, ' ').trim();
		if (!cleaned) {
			return 'Пользователь';
		}
		return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
	}

	async function handleSubmit(event: SubmitEvent): Promise<void> {
		event.preventDefault();
		formError = '';
		fieldErrors = {};

		const parsed = registerSchema.safeParse({ email, password });
		if (!parsed.success) {
			fieldErrors = extractFieldErrors(parsed.error);
			return;
		}

		submitting = true;
		try {
			const result = await authClient.signUp.email({
				name: deriveDisplayName(parsed.data.email),
				email: parsed.data.email,
				password: parsed.data.password
			});

			if (result.error) {
				formError =
					result.error.code === 'USER_ALREADY_EXISTS'
						? 'Пользователь с таким адресом уже зарегистрирован'
						: result.error.message ?? 'Не удалось создать аккаунт';
				return;
			}

			await invalidateAll();
			await goto('/account');
		} catch {
			formError = 'Сервис регистрации временно недоступен. Проверьте подключение к базе данных.';
		} finally {
			submitting = false;
		}
	}
</script>

<Seo
	title="Регистрация"
	description="Создайте аккаунт Stackpass для оформления подписок на ИИ и получения пакетов API-токенов."
	path="/register"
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
					Регистрация
				</h1>
				<p class="mt-2 text-[16px] leading-[21px] font-medium text-text-muted sm:text-[17px]">
					Создайте аккаунт для покупок.
				</p>

				<form onsubmit={handleSubmit} novalidate class="mt-8 space-y-5">
					<div>
						<label for="register-email" class="block text-[15px] leading-[19px] font-medium text-text-muted">
							Электронная почта
						</label>
						<input
							id="register-email"
							name="email"
							type="email"
							autocomplete="email"
							required
							bind:value={email}
							placeholder="alex@example.com"
							aria-invalid={Boolean(fieldErrors.email)}
							aria-describedby={fieldErrors.email ? 'register-email-error' : undefined}
							class="mt-2.5 h-14 w-full rounded-[14px] bg-surface-input px-4 text-[17px] font-medium text-text-primary placeholder:text-text-muted/50 focus:ring-2 focus:ring-accent-link/70 focus:outline-none"
						/>
						{#if fieldErrors.email}
							<p id="register-email-error" class="mt-2 text-[14px] text-[#ff8b8b]">
								{fieldErrors.email}
							</p>
						{/if}
					</div>

					<div>
						<label for="register-password" class="block text-[15px] leading-[19px] font-medium text-text-muted">
							Пароль
						</label>
						<input
							id="register-password"
							name="password"
							type="password"
							autocomplete="new-password"
							required
							bind:value={password}
							placeholder="••••••••••••"
							aria-invalid={Boolean(fieldErrors.password)}
							aria-describedby="register-password-hint"
							class="mt-2.5 h-14 w-full rounded-[14px] bg-surface-input px-4 text-[17px] font-medium text-text-primary placeholder:text-text-muted/50 focus:ring-2 focus:ring-accent-link/70 focus:outline-none"
						/>
						<p
							id="register-password-hint"
							class="mt-2 text-[14px] leading-[18px] {fieldErrors.password ? 'text-[#ff8b8b]' : 'text-text-muted'}"
						>
							{fieldErrors.password ?? 'Минимум 8 символов'}
						</p>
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
						<span>{submitting ? 'Создание аккаунта…' : 'Создать аккаунт'}</span>
						<ArrowRight size={20} weight="regular" aria-hidden="true" />
					</button>
				</form>

				<div class="mt-6 text-center">
					<a
						href="/login"
						class="inline-flex h-[46px] items-center justify-center text-[15px] leading-[19px] font-semibold text-text-primary transition-colors hover:text-accent-link"
					>
						Уже есть аккаунт? Войти
					</a>
				</div>
			</div>
		</div>
	</div>
</section>
