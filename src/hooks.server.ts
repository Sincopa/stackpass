import { building } from '$app/environment';
import type { Handle } from '@sveltejs/kit';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { auth } from '$lib/server/auth';

/**
 * Hydrates the authenticated user and session into `event.locals` on every request
 * and delegates `/api/auth/*` endpoints to Better Auth.
 *
 * @param input - SvelteKit handle event and resolve function.
 * @returns The HTTP response produced by Better Auth or the matched route.
 */
export const handle: Handle = async ({ event, resolve }) => {
	if (!building) {
		try {
			const sessionData = await auth.api.getSession({
				headers: event.request.headers
			});
			event.locals.user = sessionData?.user ?? null;
			event.locals.session = sessionData?.session ?? null;
		} catch {
			event.locals.user = null;
			event.locals.session = null;
		}
	}

	return svelteKitHandler({ event, resolve, auth, building });
};
