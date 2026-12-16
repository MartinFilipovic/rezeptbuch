// Shared types and pure helper functions (usable on server and client).

export const CATEGORIES = ['Frühstück', 'Hauptgericht', 'Salat', 'Snack', 'Dessert'] as const;
export type Category = (typeof CATEGORIES)[number];

export const SORT_OPTIONS = {
	neu: 'Neueste zuerst',
	zeit: 'Schnellste zuerst',
	preis: 'Günstigste zuerst',
	name: 'Name (A–Z)'
} as const;
export type SortKey = keyof typeof SORT_OPTIONS;

export interface Ingredient {
	amount: number | null;
	unit: string;
	name: string;
}

export interface RecipeInput {
	title: string;
	description: string;
	category: Category;
	prepMinutes: number;
	servings: number;
	costChf: number | null;
	imageUrl: string | null;
	steps: string;
	ingredients: Ingredient[];
}

export interface Recipe extends RecipeInput {
	id: number;
	isFavorite: boolean;
	createdAt: Date;
	updatedAt: Date;
}

export type RecipeSummary = Omit<Recipe, 'ingredients' | 'steps'>;

/** Raw form values, sent back to the form when validation fails. */
export interface RecipeFormValues {
	title: string;
	description: string;
	category: string;
	prepMinutes: string;
	servings: string;
	costChf: string;
	imageUrl: string;
	steps: string;
	ingredients: { amount: string; unit: string; name: string }[];
}

export type FieldErrors = Partial<Record<keyof RecipeFormValues, string>>;

export type ParseResult =
	| { ok: true; data: RecipeInput }
	| { ok: false; errors: FieldErrors; values: RecipeFormValues };

/** Parses a number written with a dot or comma ("1,5"), or a simple fraction ("1/2"). */
export function parseNumber(raw: string): number | null {
	const value = raw.trim().replace(',', '.');
	if (value === '') return null;
	const fraction = /^(\d+)\s*\/\s*(\d+)$/.exec(value);
	if (fraction) {
		const denominator = Number(fraction[2]);
		return denominator === 0 ? NaN : Number(fraction[1]) / denominator;
	}
	return /^\d*\.?\d+$/.test(value) ? Number(value) : NaN;
}

function text(form: FormData, key: string): string {
	const value = form.get(key);
	return typeof value === 'string' ? value.trim() : '';
}

function all(form: FormData, key: string): string[] {
	return form.getAll(key).map((v) => (typeof v === 'string' ? v.trim() : ''));
}

/** Reads and validates the recipe form. Returns either clean data or field errors. */
export function parseRecipeForm(form: FormData): ParseResult {
	const amounts = all(form, 'ingredient_amount');
	const units = all(form, 'ingredient_unit');
	const names = all(form, 'ingredient_name');

	const values: RecipeFormValues = {
		title: text(form, 'title'),
		description: text(form, 'description'),
		category: text(form, 'category'),
		prepMinutes: text(form, 'prepMinutes'),
		servings: text(form, 'servings'),
		costChf: text(form, 'costChf'),
		imageUrl: text(form, 'imageUrl'),
		steps: text(form, 'steps'),
		ingredients: names
			.map((name, i) => ({ amount: amounts[i] ?? '', unit: units[i] ?? '', name }))
			.filter((row) => row.name || row.amount || row.unit)
	};

	const errors: FieldErrors = {};

	if (!values.title) errors.title = 'Bitte gib einen Titel ein.';
	else if (values.title.length > 100) errors.title = 'Der Titel darf höchstens 100 Zeichen lang sein.';

	if (!CATEGORIES.includes(values.category as Category)) errors.category = 'Bitte wähle eine Kategorie.';

	const prepMinutes = parseNumber(values.prepMinutes);
	if (prepMinutes === null || !Number.isInteger(prepMinutes) || prepMinutes < 1 || prepMinutes > 1440)
		errors.prepMinutes = 'Bitte gib die Zubereitungszeit in ganzen Minuten an (1–1440).';

	const servings = parseNumber(values.servings);
	if (servings === null || !Number.isInteger(servings) || servings < 1 || servings > 50)
		errors.servings = 'Bitte gib eine Portionenzahl zwischen 1 und 50 an.';

	const costChf = parseNumber(values.costChf);
	if (costChf !== null && (Number.isNaN(costChf) || costChf > 1000))
		errors.costChf = 'Bitte gib die Kosten als Zahl an, z. B. 4.50.';

	if (values.imageUrl && !/^https?:\/\/\S+$/i.test(values.imageUrl))
		errors.imageUrl = 'Die Bild-Adresse muss mit http:// oder https:// beginnen.';

	const ingredients: Ingredient[] = [];
	for (const row of values.ingredients) {
		const amount = parseNumber(row.amount);
		if (!row.name) {
			errors.ingredients = 'Jede Zutat braucht einen Namen.';
		} else if (amount !== null && (Number.isNaN(amount) || amount <= 0)) {
			errors.ingredients = `Die Menge bei «${row.name}» ist keine gültige Zahl.`;
		} else {
			ingredients.push({ amount, unit: row.unit, name: row.name });
		}
	}
	if (values.ingredients.length === 0) errors.ingredients = 'Bitte erfasse mindestens eine Zutat.';

	if (!values.steps) errors.steps = 'Bitte beschreibe die Zubereitung.';

	if (Object.keys(errors).length > 0) return { ok: false, errors, values };

	return {
		ok: true,
		data: {
			title: values.title,
			description: values.description,
			category: values.category as Category,
			prepMinutes: prepMinutes!,
			servings: servings!,
			costChf: costChf === null ? null : Math.round(costChf * 100) / 100,
			imageUrl: values.imageUrl || null,
			steps: values.steps,
			ingredients
		}
	};
}

/** Turns a saved recipe back into form values (for the edit page). */
export function toFormValues(recipe?: RecipeInput): RecipeFormValues {
	if (!recipe) {
		return {
			title: '',
			description: '',
			category: '',
			prepMinutes: '',
			servings: '2',
			costChf: '',
			imageUrl: '',
			steps: '',
			ingredients: []
		};
	}
	return {
		title: recipe.title,
		description: recipe.description,
		category: recipe.category,
		prepMinutes: String(recipe.prepMinutes),
		servings: String(recipe.servings),
		costChf: recipe.costChf === null ? '' : recipe.costChf.toFixed(2),
		imageUrl: recipe.imageUrl ?? '',
		steps: recipe.steps,
		ingredients: recipe.ingredients.map((i) => ({
			amount: i.amount === null ? '' : String(i.amount),
			unit: i.unit,
			name: i.name
		}))
	};
}

/** Scales an ingredient amount from the recipe's servings to the wanted servings. */
export function scaleAmount(amount: number | null, from: number, to: number): number | null {
	if (amount === null || from <= 0) return amount;
	return (amount * to) / from;
}

const FRACTIONS: [number, string][] = [
	[0.25, '¼'],
	[1 / 3, '⅓'],
	[0.5, '½'],
	[2 / 3, '⅔'],
	[0.75, '¾']
];

/** Formats an amount for display: 0.5 → "½", 1.5 → "1½", 2.25 → "2¼", 133.33 → "133". */
export function formatAmount(amount: number | null): string {
	if (amount === null) return '';
	if (amount >= 10) return String(Math.round(amount));
	const whole = Math.floor(amount);
	const rest = amount - whole;
	if (rest < 0.05) return String(whole);
	if (rest > 0.95) return String(whole + 1);
	for (const [value, symbol] of FRACTIONS) {
		if (Math.abs(rest - value) < 0.04) return whole === 0 ? symbol : `${whole}${symbol}`;
	}
	return (Math.round(amount * 10) / 10).toString().replace('.', ',');
}

/** "4.5" → "CHF 4.50" */
export function formatChf(value: number | null): string {
	return value === null ? '–' : `CHF ${value.toFixed(2)}`;
}

/** Cost per serving, or null if no cost is known. */
export function costPerServing(costChf: number | null, servings: number): number | null {
	return costChf === null || servings <= 0 ? null : costChf / servings;
}

/** Splits the steps text into a list (one step per non-empty line). */
export function splitSteps(steps: string): string[] {
	return steps
		.split(/\r?\n/)
		.map((s) => s.replace(/^\s*(\d+[.)]|[-*•])\s*/, '').trim())
		.filter(Boolean);
}

export const CATEGORY_EMOJI: Record<Category, string> = {
	Frühstück: '🥣',
	Hauptgericht: '🍲',
	Salat: '🥗',
	Snack: '🥪',
	Dessert: '🥞'
};
