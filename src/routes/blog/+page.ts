import { getAllBlogPosts } from '$lib/data/blog';
import type { PageLoad } from './$types';

export const load: PageLoad = () => {
	return {
		posts: getAllBlogPosts()
	};
};
