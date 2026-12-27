import { error } from '@sveltejs/kit';
import { entries, findPublication } from '#lib/publications.ts';
import type { PageLoad } from './$types';

export { entries };

export const load: PageLoad = ({ params }) => {
	const publication = findPublication(params.slug);
	if (!publication) error(404, 'Publication not found');
	return { publication };
};
