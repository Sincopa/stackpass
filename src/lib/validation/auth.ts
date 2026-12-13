import { z } from 'zod';

export const loginSchema = z.object({
	email: z
		.string()
		.trim()
		.min(1, 'Введите электронную почту')
		.email('Введите корректный адрес электронной почты'),
	password: z.string().min(1, 'Введите пароль')
});

export const registerSchema = z.object({
	email: z
		.string()
		.trim()
		.min(1, 'Введите электронную почту')
		.email('Введите корректный адрес электронной почты'),
	password: z.string().min(8, 'Минимум 8 символов')
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;

/**
 * Extracts the first validation error per field from a ZodError.
 *
 * @param error - Zod validation error returned by `safeParse`.
 * @returns A map from field name to its first Russian error message.
 */
export function extractFieldErrors(error: z.ZodError): Record<string, string> {
	const result: Record<string, string> = {};
	for (const issue of error.issues) {
		const key = issue.path[0];
		if (typeof key === 'string' && !(key in result)) {
			result[key] = issue.message;
		}
	}
	return result;
}
