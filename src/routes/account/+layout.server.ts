import type { LayoutServerLoad } from './$types';

export interface AccountProfile {
	name: string;
	email: string;
	authenticated: boolean;
}

const DEMO_PROFILE: AccountProfile = {
	name: 'Алексей',
	email: 'alex@example.com',
	authenticated: false
};

export const load: LayoutServerLoad = async ({ locals }) => {
	if (locals.user) {
		return {
			profile: {
				name: locals.user.name,
				email: locals.user.email,
				authenticated: true
			} satisfies AccountProfile
		};
	}

	return {
		profile: DEMO_PROFILE
	};
};
