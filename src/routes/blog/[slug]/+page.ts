import { error } from '@sveltejs/kit';
import { getBlogPostBySlug } from '$lib/data/blog';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const post = getBlogPostBySlug(params.slug);
	if (!post) {
		error(404, 'Статья не найдена');
	}
	return { post };
};
