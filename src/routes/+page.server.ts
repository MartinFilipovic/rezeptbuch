import { getDb } from '#lib/server/db.ts';
import { listRecipes } from '#lib/server/recipes.ts';
import { CATEGORIES, SORT_OPTIONS, type SortKey } from '#lib/recipes.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const q = url.searchParams.get('q')?.trim() ?? '';
	const categoryParam = url.searchParams.get('kategorie') ?? '';
	const category = (CATEGORIES as readonly string[]).includes(categoryParam) ? categoryParam : '';
	const sortParam = url.searchParams.get('sortierung') ?? 'neu';
	const sort: SortKey = sortParam in SORT_OPTIONS ? (sortParam as SortKey) : 'neu';
	const favorites = url.searchParams.has('favoriten');

	const db = await getDb();
	const recipes = await listRecipes(db, { q, category, favorites, sort });

	return {
		recipes,
		filter: { q, category, sort, favorites },
		deleted: url.searchParams.get('geloescht')
	};
};
