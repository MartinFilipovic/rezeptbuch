import { fail, redirect } from '@sveltejs/kit';
import { getDb } from '#lib/server/db.ts';
import { createRecipe } from '#lib/server/recipes.ts';
import { parseRecipeForm, toFormValues } from '#lib/recipes.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = () => ({ values: toFormValues() });

export const actions: Actions = {
	default: async ({ request }) => {
		const result = parseRecipeForm(await request.formData());
		if (!result.ok) return fail(400, { errors: result.errors, values: result.values });
		const id = await createRecipe(await getDb(), result.data);
		redirect(303, `/rezepte/${id}?gespeichert=neu`);
	}
};
