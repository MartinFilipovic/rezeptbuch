import { describe, it, expect, beforeEach } from 'vitest';
import { PGlite } from '@electric-sql/pglite';
import type { Db } from './db.ts';
import { ESTIMATED_SEED_COSTS, SCHEMA_SQL, seedDatabase, SEED_RECIPES } from './schema.ts';
import {
	createRecipe,
	deleteRecipe,
	getRecipe,
	listRecipes,
	restoreRecipe,
	setFavorite,
	updateRecipe
} from './recipes.ts';
import type { RecipeInput } from '#lib/recipes.ts';
import { applyImageUpload, getImage } from './images.ts';

let db: Db;

beforeEach(async () => {
	const pg = new PGlite();
	db = {
		query: async (text, params = []) => (await pg.query(text, params)).rows as never[],
		exec: async (text) => {
			await pg.exec(text);
		}
	};
	await db.exec(SCHEMA_SQL);
});

const sample: RecipeInput = {
	title: 'Testrezept',
	description: 'Beschreibung',
	category: 'Snack',
	prepMinutes: 10,
	servings: 2,
	costChf: 3.2,
	imageUrl: null,
	steps: 'Schritt 1\nSchritt 2',
	ingredients: [
		{ amount: 100, unit: 'g', name: 'Mehl' },
		{ amount: null, unit: '', name: 'Salz' }
	]
};

describe('recipe repository', () => {
	it('creates and reads a recipe with ingredients in order', async () => {
		const id = await createRecipe(db, sample);
		const recipe = await getRecipe(db, id);
		expect(recipe?.title).toBe('Testrezept');
		expect(recipe?.costChf).toBe(3.2);
		expect(recipe?.ingredients).toEqual(sample.ingredients);
	});

	it('updates a recipe and replaces the ingredients', async () => {
		const id = await createRecipe(db, sample);
		const ok = await updateRecipe(db, id, {
			...sample,
			title: 'Neu',
			ingredients: [{ amount: 1, unit: 'kg', name: 'Kartoffeln' }]
		});
		expect(ok).toBe(true);
		const recipe = await getRecipe(db, id);
		expect(recipe?.title).toBe('Neu');
		expect(recipe?.ingredients).toEqual([{ amount: 1, unit: 'kg', name: 'Kartoffeln' }]);
	});

	it('returns false when updating a missing recipe and inserts no ingredients', async () => {
		expect(await updateRecipe(db, 999, sample)).toBe(false);
		const [{ count }] = await db.query<{ count: number }>('SELECT COUNT(*)::int AS count FROM ingredients');
		expect(count).toBe(0);
	});

	it('deletes a recipe so it is hidden, and can restore it', async () => {
		const id = await createRecipe(db, sample);
		expect(await deleteRecipe(db, id)).toBe('Testrezept');
		expect(await getRecipe(db, id)).toBeNull();
		expect(await listRecipes(db)).toEqual([]);
		expect(await setFavorite(db, id, true)).toBe(false);
		expect(await updateRecipe(db, id, sample)).toBe(false);
		expect(await deleteRecipe(db, id)).toBeNull();

		expect(await restoreRecipe(db, id)).toBe(true);
		expect((await getRecipe(db, id))?.ingredients).toEqual(sample.ingredients);
		expect(await restoreRecipe(db, id)).toBe(false);
	});

	it('removes recipes deleted more than a day ago for good', async () => {
		const old = await createRecipe(db, sample);
		await deleteRecipe(db, old);
		await db.query("UPDATE recipes SET deleted_at = NOW() - INTERVAL '25 hours' WHERE id = $1", [old]);
		await deleteRecipe(db, await createRecipe(db, sample));
		expect(await restoreRecipe(db, old)).toBe(false);
		const [{ count }] = await db.query<{ count: number }>(
			'SELECT COUNT(*)::int AS count FROM ingredients WHERE recipe_id = $1',
			[old]
		);
		expect(count).toBe(0);
	});

	it('searches title and ingredients, filters category and favorites', async () => {
		await seedDatabase(db);
		expect((await listRecipes(db)).length).toBe(SEED_RECIPES.length);
		const linsen = await listRecipes(db, { q: 'linsen' });
		expect(linsen.map((r) => r.title)).toEqual(['Linsen-Dal mit Reis']);
		const eier = await listRecipes(db, { q: 'Eier' });
		expect(eier.length).toBeGreaterThan(1);
		const fruehstueck = await listRecipes(db, { category: 'Frühstück' });
		expect(fruehstueck.every((r) => r.category === 'Frühstück')).toBe(true);
		await setFavorite(db, fruehstueck[0].id, true);
		expect((await listRecipes(db, { favorites: true })).map((r) => r.id)).toEqual([fruehstueck[0].id]);
	});

	it('sorts by time and by price per serving', async () => {
		await seedDatabase(db);
		const byTime = await listRecipes(db, { sort: 'zeit' });
		expect(byTime[0].prepMinutes).toBe(5);
		const byPrice = await listRecipes(db, { sort: 'preis' });
		const perServing = byPrice.map((r) => (r.costChf ?? Infinity) / r.servings);
		expect(perServing).toEqual([...perServing].sort((a, b) => a - b));
	});

	it('seeds only once', async () => {
		await seedDatabase(db);
		await seedDatabase(db);
		expect((await listRecipes(db)).length).toBe(SEED_RECIPES.length);
	});

	it('filters by maximum price per serving and maximum time', async () => {
		await seedDatabase(db);
		const cheap = await listRecipes(db, { maxCostPerServing: 2 });
		expect(cheap.length).toBeGreaterThan(0);
		expect(cheap.every((r) => r.costChf !== null && r.costChf / r.servings <= 2)).toBe(true);
		const quick = await listRecipes(db, { maxMinutes: 15 });
		expect(quick.length).toBeGreaterThan(0);
		expect(quick.every((r) => r.prepMinutes <= 15)).toBe(true);
	});

	it('adds the newer example recipes once to a database seeded with the first 8', async () => {
		for (const recipe of SEED_RECIPES.slice(0, 8)) await createRecipe(db, recipe);
		const [first] = await listRecipes(db, { q: 'Shakshuka' });
		await deleteRecipe(db, first.id);
		await seedDatabase(db);
		expect((await listRecipes(db)).length).toBe(SEED_RECIPES.length - 1);
		await seedDatabase(db);
		expect((await listRecipes(db)).length).toBe(SEED_RECIPES.length - 1);
	});

	it('adds illustrations to older example recipes but keeps own photos and removes duplicates', async () => {
		for (const recipe of SEED_RECIPES) await createRecipe(db, { ...recipe, imageUrl: null });
		await createRecipe(db, { ...SEED_RECIPES[19], imageUrl: null });
		const [pasta] = await listRecipes(db, { q: 'Aglio' });
		await updateRecipe(db, pasta.id, { ...SEED_RECIPES[0], imageUrl: '/bilder/7' });
		await db.query("INSERT INTO app_meta (key, value) VALUES ('seed_count', '20')");
		await seedDatabase(db);
		const all = await listRecipes(db);
		expect(all.length).toBe(SEED_RECIPES.length);
		expect(all.find((r) => r.title === 'Pasta Aglio e Olio')?.imageUrl).toBe('/bilder/7');
		expect(all.find((r) => r.title === 'Shakshuka')?.imageUrl).toBe('/illustrationen/shakshuka.svg');
		expect(all.every((r) => r.imageUrl)).toBe(true);
	});

	it('updates estimated example prices once but keeps prices someone changed', async () => {
		for (const recipe of SEED_RECIPES) {
			await createRecipe(db, { ...recipe, costChf: ESTIMATED_SEED_COSTS[recipe.title] });
		}
		const [chili] = await listRecipes(db, { q: 'Chili sin Carne' });
		const chiliRecipe = SEED_RECIPES.find((r) => r.title === 'Chili sin Carne')!;
		await updateRecipe(db, chili.id, { ...chiliRecipe, costChf: 9.9 });
		await db.query("INSERT INTO app_meta (key, value) VALUES ('seed_count', '20')");
		await seedDatabase(db);
		const all = await listRecipes(db);
		const shakshuka = SEED_RECIPES.find((r) => r.title === 'Shakshuka')!;
		expect(all.find((r) => r.title === 'Shakshuka')?.costChf).toBe(shakshuka.costChf);
		expect(all.find((r) => r.title === 'Chili sin Carne')?.costChf).toBe(9.9);
	});

	it('stores uploaded images and applies them to the recipe', async () => {
		const form = new FormData();
		form.set('imageFile', new File([new Uint8Array([255, 216, 255, 1, 2, 3])], 'foto.jpg', { type: 'image/jpeg' }));
		const data = { ...sample };
		expect(await applyImageUpload(db, form, data)).toBeNull();
		expect(data.imageUrl).toMatch(/^\/bilder\/\d+$/);
		const image = await getImage(db, Number(data.imageUrl!.split('/').pop()));
		expect(image?.contentType).toBe('image/jpeg');
		expect([...image!.bytes]).toEqual([255, 216, 255, 1, 2, 3]);

		const wrong = new FormData();
		wrong.set('imageFile', new File(['hallo'], 'text.txt', { type: 'text/plain' }));
		expect(await applyImageUpload(db, wrong, { ...sample })).toMatch(/JPG, PNG oder WebP/);

		const remove = new FormData();
		remove.set('removeImage', '1');
		const withImage = { ...sample, imageUrl: '/bilder/1' };
		await applyImageUpload(db, remove, withImage);
		expect(withImage.imageUrl).toBeNull();
	});
});
