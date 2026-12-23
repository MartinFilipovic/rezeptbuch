import { scaleAmount, type Ingredient } from './recipes.ts';

/** One line on the shopping list. Same ingredient with the same unit is added up. */
export interface ShoppingItem {
	key: string;
	name: string;
	unit: string;
	/** null when the recipe gives no amount (e.g. «Salz, Pfeffer»). */
	amount: number | null;
	/** Titles of the recipes the item comes from. */
	recipes: string[];
	checked: boolean;
}

/** Ingredients that differ only in upper/lower case or spaces count as the same. */
export function itemKey(name: string, unit: string): string {
	const clean = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ');
	return `${clean(name)}|${clean(unit)}`;
}

/**
 * Adds the ingredients of a recipe, converted to the wanted servings, to the list.
 * Returns a new list; the given one is not changed.
 */
export function addToList(
	list: ShoppingItem[],
	recipe: { title: string; servings: number; ingredients: Ingredient[] },
	servings: number
): ShoppingItem[] {
	const next = list.map((item) => ({ ...item, recipes: [...item.recipes] }));
	for (const ing of recipe.ingredients) {
		const name = ing.name.trim();
		if (!name) continue;
		const key = itemKey(name, ing.unit);
		const amount = scaleAmount(ing.amount, recipe.servings, servings);
		const existing = next.find((item) => item.key === key);
		if (existing) {
			if (amount !== null) existing.amount = (existing.amount ?? 0) + amount;
			if (!existing.recipes.includes(recipe.title)) existing.recipes.push(recipe.title);
			existing.checked = false;
		} else {
			next.push({ key, name, unit: ing.unit.trim(), amount, recipes: [recipe.title], checked: false });
		}
	}
	return next;
}

/** Reads a stored list and drops anything that does not look like a shopping item. */
export function parseStoredList(raw: string | null): ShoppingItem[] {
	if (!raw) return [];
	try {
		const data: unknown = JSON.parse(raw);
		if (!Array.isArray(data)) return [];
		return data.filter(
			(item): item is ShoppingItem =>
				typeof item === 'object' &&
				item !== null &&
				typeof item.key === 'string' &&
				typeof item.name === 'string' &&
				typeof item.unit === 'string' &&
				(item.amount === null || typeof item.amount === 'number') &&
				Array.isArray(item.recipes) &&
				typeof item.checked === 'boolean'
		);
	} catch {
		return [];
	}
}
