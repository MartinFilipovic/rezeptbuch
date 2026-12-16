import { describe, it, expect, beforeEach } from 'vitest';
import { PGlite } from '@electric-sql/pglite';
import type { Db } from './db.ts';
import { SCHEMA_SQL, seedDatabase, SEED_RECIPES } from './schema.ts';
import {
	createRecipe,
	deleteRecipe,
	getRecipe,
	listRecipes,
	setFavorite,
	updateRecipe
} from './recipes.ts';
import type { RecipeInput } from '#lib/recipes.ts';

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

	it('deletes a recipe together with its ingredients', async () => {
		const id = await createRecipe(db, sample);
		expect(await deleteRecipe(db, id)).toBe('Testrezept');
		expect(await getRecipe(db, id)).toBeNull();
		const [{ count }] = await db.query<{ count: number }>('SELECT COUNT(*)::int AS count FROM ingredients');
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
});
