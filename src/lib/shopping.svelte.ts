import { addToList, parseStoredList, type ShoppingItem } from './shopping.ts';
import type { Ingredient } from './recipes.ts';

const browser = typeof window !== 'undefined';

const STORAGE_KEY = 'kochbuch-einkaufsliste';

/**
 * The shopping list is personal: it is kept in this browser (localStorage), not in the
 * shared database, so flatmates or test persons do not change each other's list.
 */
export const shopping = $state<{ items: ShoppingItem[]; loaded: boolean }>({ items: [], loaded: false });

export function loadShopping() {
	if (!browser || shopping.loaded) return;
	shopping.items = parseStoredList(localStorage.getItem(STORAGE_KEY));
	shopping.loaded = true;
}

function save() {
	if (browser) localStorage.setItem(STORAGE_KEY, JSON.stringify(shopping.items));
}

export function addRecipeToShopping(
	recipe: { title: string; servings: number; ingredients: Ingredient[] },
	servings: number
) {
	loadShopping();
	shopping.items = addToList(shopping.items, recipe, servings);
	save();
}

export function toggleShoppingItem(key: string, checked: boolean) {
	shopping.items = shopping.items.map((item) => (item.key === key ? { ...item, checked } : item));
	save();
}

export function removeCheckedItems() {
	shopping.items = shopping.items.filter((item) => !item.checked);
	save();
}

export function clearShopping() {
	shopping.items = [];
	save();
}
