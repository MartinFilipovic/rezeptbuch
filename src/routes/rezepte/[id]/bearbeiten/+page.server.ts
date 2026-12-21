import { error, fail, redirect } from '@sveltejs/kit';
import { getDb } from '#lib/server/db.ts';
import { getRecipe, updateRecipe } from '#lib/server/recipes.ts';
import { applyImageUpload } from '#lib/server/images.ts';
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
		const form = await request.formData();
		const result = parseRecipeForm(form);
		if (!result.ok) return fail(400, { errors: result.errors, values: result.values });
		const db = await getDb();
		const imageError = await applyImageUpload(db, form, result.data);
		if (imageError) return fail(400, { errors: { imageUrl: imageError }, values: toFormValues(result.data) });
		const ok = await updateRecipe(db, id, result.data);
		if (!ok) error(404, 'Rezept nicht gefunden');
		redirect(303, `/rezepte/${id}?gespeichert=1`);
	}
};
