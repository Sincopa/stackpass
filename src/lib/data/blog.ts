import type { Component } from 'svelte';

export interface BlogPostMetadata {
	title: string;
	category: string;
	description: string;
	cover: string;
	publishedAt: string;
	order: number;
}

export interface BlogPostSummary extends BlogPostMetadata {
	slug: string;
}

export interface BlogPost extends BlogPostSummary {
	content: Component;
}

interface MdsvexModule {
	default: Component;
	metadata: BlogPostMetadata;
}

const postModules = import.meta.glob<MdsvexModule>('/src/content/blog/*.md', {
	eager: true
});

function extractSlug(filePath: string): string {
	const fileName = filePath.split('/').pop() ?? '';
	return fileName.replace(/\.md$/, '');
}

/**
 * Returns all published blog posts sorted by editorial display order.
 *
 * @returns Ordered list of blog post metadata summaries.
 */
export function getAllBlogPosts(): BlogPostSummary[] {
	return Object.entries(postModules)
		.map(([filePath, mod]) => ({
			slug: extractSlug(filePath),
			...mod.metadata
		}))
		.sort((a, b) => a.order - b.order);
}

/**
 * Loads a single compiled mdsvex blog post by its URL slug.
 *
 * @param slug - URL slug matching the markdown filename without extension.
 * @returns The blog post metadata and Svelte component, or `null` if not found.
 */
export function getBlogPostBySlug(slug: string): BlogPost | null {
	const match = Object.entries(postModules).find(([filePath]) => extractSlug(filePath) === slug);
	if (!match) {
		return null;
	}
	const [, mod] = match;
	return {
		slug,
		...mod.metadata,
		content: mod.default
	};
}
