import { error, redirect } from '@sveltejs/kit';
import { getDb } from '#lib/server/db.ts';
import { listRecipes, restoreRecipe, setFavorite } from '#lib/server/recipes.ts';
import { parseId } from '#lib/server/params.ts';
import {
	CATEGORIES,
	MAX_COST_OPTIONS,
	MAX_MINUTES_OPTIONS,
	SORT_OPTIONS,
	type SortKey
} from '#lib/recipes.ts';
import type { Actions, PageServerLoad } from './$types';

/** Reads a filter value and accepts it only if it is one of the offered options. */
function option(raw: string | null, options: readonly number[]): number | undefined {
	const value = Number(raw);
	return raw && options.includes(value) ? value : undefined;
}

export const load: PageServerLoad = async ({ url }) => {
	const q = url.searchParams.get('q')?.trim() ?? '';
	const categoryParam = url.searchParams.get('kategorie') ?? '';
	const category = (CATEGORIES as readonly string[]).includes(categoryParam) ? categoryParam : '';
	const sortParam = url.searchParams.get('sortierung') ?? 'neu';
	const sort: SortKey = sortParam in SORT_OPTIONS ? (sortParam as SortKey) : 'neu';
	const favorites = url.searchParams.has('favoriten');
	const maxCost = option(url.searchParams.get('maxpreis'), MAX_COST_OPTIONS);
	const maxMinutes = option(url.searchParams.get('maxzeit'), MAX_MINUTES_OPTIONS);

	const db = await getDb();
	const recipes = await listRecipes(db, {
		q,
		category,
		favorites,
		sort,
		maxCostPerServing: maxCost,
		maxMinutes
	});

	return {
		recipes,
		filter: { q, category, sort, favorites, maxCost, maxMinutes },
		deleted: url.searchParams.get('geloescht'),
		deletedId: url.searchParams.get('rezept')
	};
};

export const actions: Actions = {
	/** Star on a recipe card: marks or unmarks a favorite without leaving the overview. */
	favorite: async ({ request }) => {
		const form = await request.formData();
		const id = parseId(String(form.get('id') ?? ''));
		const ok = await setFavorite(await getDb(), id, form.get('favorite') === '1');
		if (!ok) error(404, 'Rezept nicht gefunden');
		return { favoriteId: id };
	},
	/** «Rückgängig» after deleting: brings the recipe back. */
	restore: async ({ request }) => {
		const form = await request.formData();
		const id = parseId(String(form.get('id') ?? ''));
		const ok = await restoreRecipe(await getDb(), id);
		if (!ok) error(404, 'Das Rezept kann nicht mehr wiederhergestellt werden.');
		redirect(303, `/rezepte/${id}?gespeichert=wiederhergestellt`);
	}
};
