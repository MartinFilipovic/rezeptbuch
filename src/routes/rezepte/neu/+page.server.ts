import { fail, redirect } from '@sveltejs/kit';
import { getDb } from '#lib/server/db.ts';
import { createRecipe } from '#lib/server/recipes.ts';
import { applyImageUpload } from '#lib/server/images.ts';
import { parseRecipeForm, toFormValues } from '#lib/recipes.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = () => ({ values: toFormValues() });

export const actions: Actions = {
	default: async ({ request }) => {
		const form = await request.formData();
		const result = parseRecipeForm(form);
		if (!result.ok) return fail(400, { errors: result.errors, values: result.values });
		const db = await getDb();
		const imageError = await applyImageUpload(db, form, result.data);
		if (imageError) return fail(400, { errors: { imageUrl: imageError }, values: toFormValues(result.data) });
		const id = await createRecipe(db, result.data);
		redirect(303, `/rezepte/${id}?gespeichert=neu`);
	}
};
