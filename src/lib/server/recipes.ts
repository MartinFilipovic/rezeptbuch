import type { Db } from './db.ts';
import type { Category, Recipe, RecipeInput, RecipeSummary, SortKey } from '#lib/recipes.ts';

interface RecipeRow {
	id: number;
	title: string;
	description: string;
	category: string;
	prep_minutes: number;
	servings: number;
	cost_chf: number | null;
	image_url: string | null;
	steps: string;
	is_favorite: boolean;
	created_at: Date;
	updated_at: Date;
}

interface IngredientRow {
	name: string;
	amount: number | null;
	unit: string;
}

function toSummary(row: RecipeRow): RecipeSummary {
	return {
		id: row.id,
		title: row.title,
		description: row.description,
		category: row.category as Category,
		prepMinutes: row.prep_minutes,
		servings: row.servings,
		costChf: row.cost_chf === null ? null : Number(row.cost_chf),
		imageUrl: row.image_url,
		isFavorite: row.is_favorite,
		createdAt: new Date(row.created_at),
		updatedAt: new Date(row.updated_at)
	};
}

export interface RecipeFilter {
	q?: string;
	category?: string;
	favorites?: boolean;
	/** Maximum cost per serving in CHF. */
	maxCostPerServing?: number;
	/** Maximum preparation time in minutes. */
	maxMinutes?: number;
	sort?: SortKey;
}

const ORDER_BY: Record<SortKey, string> = {
	neu: 'created_at DESC, id DESC',
	zeit: 'prep_minutes ASC, title ASC',
	preis: '(cost_chf / servings) ASC NULLS LAST, title ASC',
	name: 'LOWER(title) ASC'
};

/** Lists recipes; the search matches title, description and ingredient names. */
export async function listRecipes(db: Db, filter: RecipeFilter = {}): Promise<RecipeSummary[]> {
	const where: string[] = ['deleted_at IS NULL'];
	const params: unknown[] = [];
	if (filter.q) {
		params.push(`%${filter.q.replace(/[\\%_]/g, (c) => '\\' + c)}%`);
		const p = `$${params.length}`;
		where.push(
			`(title ILIKE ${p} OR description ILIKE ${p} OR EXISTS (SELECT 1 FROM ingredients i WHERE i.recipe_id = recipes.id AND i.name ILIKE ${p}))`
		);
	}
	if (filter.category) {
		params.push(filter.category);
		where.push(`category = $${params.length}`);
	}
	if (filter.favorites) where.push('is_favorite');
	if (filter.maxCostPerServing !== undefined) {
		params.push(filter.maxCostPerServing);
		where.push(`cost_chf / servings <= $${params.length}`);
	}
	if (filter.maxMinutes !== undefined) {
		params.push(filter.maxMinutes);
		where.push(`prep_minutes <= $${params.length}`);
	}

	const rows = await db.query<RecipeRow>(
		`SELECT * FROM recipes WHERE ${where.join(' AND ')}
		 ORDER BY ${ORDER_BY[filter.sort ?? 'neu']}`,
		params
	);
	return rows.map(toSummary);
}

export async function getRecipe(db: Db, id: number): Promise<Recipe | null> {
	const [row] = await db.query<RecipeRow>('SELECT * FROM recipes WHERE id = $1 AND deleted_at IS NULL',
		[id]);
	if (!row) return null;
	const ingredients = await db.query<IngredientRow>(
		'SELECT name, amount, unit FROM ingredients WHERE recipe_id = $1 ORDER BY position',
		[id]
	);
	return {
		...toSummary(row),
		steps: row.steps,
		ingredients: ingredients.map((i) => ({
			name: i.name,
			amount: i.amount === null ? null : Number(i.amount),
			unit: i.unit
		}))
	};
}

// Recipe and ingredients are written in one statement (data-modifying CTEs), so it is atomic.
const INSERT_INGREDIENTS = `
	INSERT INTO ingredients (recipe_id, position, name, amount, unit)
	SELECT r.id, t.ord, t.x->>'name', (t.x->>'amount')::double precision, COALESCE(t.x->>'unit', '')
	FROM r, jsonb_array_elements(($9::text)::jsonb) WITH ORDINALITY AS t(x, ord)`;

function recipeParams(input: RecipeInput): unknown[] {
	return [
		input.title,
		input.description,
		input.category,
		input.prepMinutes,
		input.servings,
		input.costChf,
		input.imageUrl,
		input.steps,
		JSON.stringify(input.ingredients)
	];
}

export async function createRecipe(db: Db, input: RecipeInput): Promise<number> {
	const [row] = await db.query<{ id: number }>(
		`WITH r AS (
			INSERT INTO recipes (title, description, category, prep_minutes, servings, cost_chf, image_url, steps)
			VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
			RETURNING id
		), i AS (${INSERT_INGREDIENTS})
		SELECT id FROM r`,
		recipeParams(input)
	);
	return row.id;
}

/** Updates a recipe and replaces its ingredients. Returns false if the recipe does not exist. */
export async function updateRecipe(db: Db, id: number, input: RecipeInput): Promise<boolean> {
	const rows = await db.query<{ id: number }>(
		`WITH r AS (
			UPDATE recipes SET title = $1, description = $2, category = $3, prep_minutes = $4,
				servings = $5, cost_chf = $6, image_url = $7, steps = $8, updated_at = NOW()
			WHERE id = $10 AND deleted_at IS NULL
			RETURNING id
		), d AS (
			DELETE FROM ingredients WHERE recipe_id IN (SELECT id FROM r)
		), i AS (${INSERT_INGREDIENTS})
		SELECT id FROM r`,
		[...recipeParams(input), id]
	);
	return rows.length > 0;
}

/** How long a deleted recipe can be restored before it is removed for good. */
export const RESTORE_HOURS = 24;

/**
 * Deletes a recipe (soft delete, so it can be restored for a while) and returns its title.
 * Recipes deleted more than RESTORE_HOURS ago are removed permanently at the same time.
 */
export async function deleteRecipe(db: Db, id: number): Promise<string | null> {
	const [row] = await db.query<{ title: string }>(
		'UPDATE recipes SET deleted_at = NOW() WHERE id = $1 AND deleted_at IS NULL RETURNING title',
		[id]
	);
	await db.query(
		`DELETE FROM recipes WHERE deleted_at < NOW() - INTERVAL '${RESTORE_HOURS} hours'`
	);
	return row?.title ?? null;
}

/** Restores a deleted recipe. Returns false if there is nothing to restore. */
export async function restoreRecipe(db: Db, id: number): Promise<boolean> {
	const rows = await db.query(
		'UPDATE recipes SET deleted_at = NULL WHERE id = $1 AND deleted_at IS NOT NULL RETURNING id',
		[id]
	);
	return rows.length > 0;
}

export async function setFavorite(db: Db, id: number, favorite: boolean): Promise<boolean> {
	const rows = await db.query(
		'UPDATE recipes SET is_favorite = $2 WHERE id = $1 AND deleted_at IS NULL RETURNING id',
		[id, favorite]
	);
	return rows.length > 0;
}
