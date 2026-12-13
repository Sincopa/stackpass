export type BrandIconKey = 'openai' | 'claudeCode' | 'gemini' | 'claudeSonnet';

export interface CatalogItem {
	id: string;
	name: string;
	provider: string;
	category: 'subscription' | 'api';
	priceRub: number;
	priceLabel: string;
	priceShort: string;
	periodLabel: string;
	description: string;
	icon: BrandIconKey;
}

export const SUBSCRIPTIONS: readonly CatalogItem[] = [
	{
		id: 'chatgpt-plus',
		name: 'ChatGPT Plus',
		provider: 'OpenAI',
		category: 'subscription',
		priceRub: 2490,
		priceLabel: '2 490 ₽ / месяц',
		priceShort: '2 490 ₽',
		periodLabel: 'Подписка на месяц',
		description: 'Тексты, изображения и анализ файлов',
		icon: 'openai'
	},
	{
		id: 'claude-code',
		name: 'Claude Code',
		provider: 'Anthropic',
		category: 'subscription',
		priceRub: 2690,
		priceLabel: '2 690 ₽ / месяц',
		priceShort: '2 690 ₽',
		periodLabel: 'Подписка на месяц',
		description: 'Работа с кодом прямо в терминале',
		icon: 'claudeCode'
	},
	{
		id: 'google-ai-pro',
		name: 'Google AI Pro',
		provider: 'Google',
		category: 'subscription',
		priceRub: 2290,
		priceLabel: '2 290 ₽ / месяц',
		priceShort: '2 290 ₽',
		periodLabel: 'Подписка на месяц',
		description: 'Gemini в Gmail, Документах и Диске',
		icon: 'gemini'
	}
] as const;

export const API_TOKENS: readonly CatalogItem[] = [
	{
		id: 'gpt-4-1',
		name: 'GPT-4.1',
		provider: 'OpenAI',
		category: 'api',
		priceRub: 490,
		priceLabel: '490 ₽ / 1 млн токенов',
		priceShort: '490 ₽',
		periodLabel: 'Пакет 1 млн токенов',
		description: 'Для чат-ботов и обработки документов',
		icon: 'openai'
	},
	{
		id: 'claude-sonnet-4',
		name: 'Claude Sonnet 4',
		provider: 'Anthropic',
		category: 'api',
		priceRub: 790,
		priceLabel: '790 ₽ / 1 млн токенов',
		priceShort: '790 ₽',
		periodLabel: 'Пакет 1 млн токенов',
		description: 'Для агентов и работы с кодом',
		icon: 'claudeSonnet'
	},
	{
		id: 'gemini-2-5-pro',
		name: 'Gemini 2.5 Pro',
		provider: 'Google',
		category: 'api',
		priceRub: 390,
		priceLabel: '390 ₽ / 1 млн токенов',
		priceShort: '390 ₽',
		periodLabel: 'Пакет 1 млн токенов',
		description: 'Для анализа текста, видео и аудио',
		icon: 'gemini'
	}
] as const;
