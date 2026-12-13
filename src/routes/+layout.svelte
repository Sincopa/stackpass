<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import Footer from '$lib/components/Footer.svelte';
	import Header from '$lib/components/Header.svelte';

	let { children, data } = $props();

	const isAccountRoute = $derived(page.url.pathname.startsWith('/account'));
	const isAuthRoute = $derived(
		page.url.pathname === '/login' || page.url.pathname === '/register'
	);
</script>

{#if isAccountRoute}
	{@render children()}
{:else}
	<div class="flex min-h-dvh flex-col bg-bg-primary">
		<div class={isAuthRoute ? 'bg-graphite-hero flex flex-1 flex-col' : 'flex flex-1 flex-col'}>
			<Header isAuthenticated={Boolean(data.user)} />
			<main class="flex-1">
				{@render children()}
			</main>
		</div>
		{#if !isAuthRoute}
			<Footer />
		{/if}
	</div>
{/if}
