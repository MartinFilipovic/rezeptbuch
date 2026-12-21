import { error, redirect } from '@sveltejs/kit';
import { getDb } from '#lib/server/db.ts';
import { deleteRecipe, getRecipe, setFavorite } from '#lib/server/recipes.ts';
import { parseId } from '#lib/server/params.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, url }) => {
	const recipe = await getRecipe(await getDb(), parseId(params.id));
	if (!recipe) error(404, 'Rezept nicht gefunden');
	return { recipe, saved: url.searchParams.get('gespeichert') };
};

export const actions: Actions = {
	favorite: async ({ params, request }) => {
		const form = await request.formData();
		const ok = await setFavorite(await getDb(), parseId(params.id), form.get('favorite') === '1');
		if (!ok) error(404, 'Rezept nicht gefunden');
		return { favoriteUpdated: true };
	},
	delete: async ({ params }) => {
		const title = await deleteRecipe(await getDb(), parseId(params.id));
		if (title === null) error(404, 'Rezept nicht gefunden');
		redirect(303, `/?geloescht=${encodeURIComponent(title)}&rezept=${parseId(params.id)}`);
	}
};
