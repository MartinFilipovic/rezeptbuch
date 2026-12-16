import { error, fail, redirect } from '@sveltejs/kit';
import { getDb } from '#lib/server/db.ts';
import { getRecipe, updateRecipe } from '#lib/server/recipes.ts';
import { parseRecipeForm, toFormValues } from '#lib/recipes.ts';
import { parseId } from '#lib/server/params.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const recipe = await getRecipe(await getDb(), parseId(params.id));
	if (!recipe) error(404, 'Rezept nicht gefunden');
	return { id: recipe.id, title: recipe.title, values: toFormValues(recipe) };
};

export const actions: Actions = {
	default: async ({ params, request }) => {
		const id = parseId(params.id);
		const result = parseRecipeForm(await request.formData());
		if (!result.ok) return fail(400, { errors: result.errors, values: result.values });
		const ok = await updateRecipe(await getDb(), id, result.data);
		if (!ok) error(404, 'Rezept nicht gefunden');
		redirect(303, `/rezepte/${id}?gespeichert=1`);
	}
};
