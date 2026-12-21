import { describe, it, expect } from 'vitest';
import {
	findStepMinutes,
	formatAmount,
	formatCountdown,
	parseNumber, parseRecipeForm, scaleAmount, splitSteps, toFormValues } from './recipes.ts';

function form(entries: [string, string][]): FormData {
	const f = new FormData();
	for (const [k, v] of entries) f.append(k, v);
	return f;
}

const valid: [string, string][] = [
	['title', ' Pasta '],
	['description', ''],
	['category', 'Hauptgericht'],
	['prepMinutes', '15'],
	['servings', '2'],
	['costChf', '4,5'],
	['imageUrl', ''],
	['steps', 'Kochen'],
	['ingredient_amount', '200'],
	['ingredient_unit', 'g'],
	['ingredient_name', 'Spaghetti'],
	['ingredient_amount', ''],
	['ingredient_unit', ''],
	['ingredient_name', ''] // empty row is ignored
];

describe('parseNumber', () => {
	it('accepts dot, comma and fractions', () => {
		expect(parseNumber('1.5')).toBe(1.5);
		expect(parseNumber('1,5')).toBe(1.5);
		expect(parseNumber('1/2')).toBe(0.5);
		expect(parseNumber('')).toBeNull();
		expect(parseNumber('abc')).toBeNaN();
		expect(parseNumber('1/0')).toBeNaN();
	});
});

describe('parseRecipeForm', () => {
	it('returns clean data for a valid form', () => {
		const result = parseRecipeForm(form(valid));
		expect(result.ok).toBe(true);
		if (result.ok) {
			expect(result.data.title).toBe('Pasta');
			expect(result.data.costChf).toBe(4.5);
			expect(result.data.ingredients).toEqual([{ amount: 200, unit: 'g', name: 'Spaghetti' }]);
		}
	});

	it('reports missing required fields', () => {
		const result = parseRecipeForm(form([['title', '']]));
		expect(result.ok).toBe(false);
		if (!result.ok) {
			expect(Object.keys(result.errors).sort()).toEqual(
				['category', 'ingredients', 'prepMinutes', 'servings', 'steps', 'title'].sort()
			);
		}
	});

	it('rejects invalid numbers, urls and nameless ingredients', () => {
		const result = parseRecipeForm(
			form([
				...valid.filter(([k]) => !['prepMinutes', 'imageUrl', 'ingredient_name'].includes(k)),
				['prepMinutes', '-3'],
				['imageUrl', 'javascript:alert(1)'],
				['ingredient_name', ''],
				['ingredient_name', '']
			])
		);
		expect(result.ok).toBe(false);
		if (!result.ok) {
			expect(result.errors.prepMinutes).toBeDefined();
			expect(result.errors.imageUrl).toBeDefined();
			expect(result.errors.ingredients).toBe('Jede Zutat braucht einen Namen.');
			expect(result.values.title).toBe('Pasta'); // values are kept for the form
		}
	});
});

describe('scaling and formatting', () => {
	it('scales amounts proportionally', () => {
		expect(scaleAmount(200, 2, 3)).toBe(300);
		expect(scaleAmount(1, 4, 2)).toBe(0.5);
		expect(scaleAmount(null, 2, 4)).toBeNull();
	});

	it('formats amounts with fractions', () => {
		expect(formatAmount(0.5)).toBe('½');
		expect(formatAmount(1.5)).toBe('1½');
		expect(formatAmount(2.25)).toBe('2¼');
		expect(formatAmount(0.333)).toBe('⅓');
		expect(formatAmount(3)).toBe('3');
		expect(formatAmount(1.15)).toBe('1,2');
		expect(formatAmount(133.33)).toBe('133');
		expect(formatAmount(null)).toBe('');
	});

	it('splits steps and strips numbering', () => {
		expect(splitSteps('1. Wasser kochen\n\n2) Salzen\n- Servieren')).toEqual([
			'Wasser kochen',
			'Salzen',
			'Servieren'
		]);
	});

	it('round-trips a recipe into form values', () => {
		const values = toFormValues({
			title: 'A',
			description: '',
			category: 'Snack',
			prepMinutes: 5,
			servings: 1,
			costChf: 2,
			imageUrl: null,
			steps: 'x',
			ingredients: [{ amount: 0.5, unit: 'l', name: 'Milch' }]
		});
		expect(values.costChf).toBe('2.00');
		expect(values.ingredients[0].amount).toBe('0.5');
	});
});

describe('step timer helpers', () => {
	it('finds the cooking time in a step', () => {
		expect(findStepMinutes('Pasta 10 Minuten kochen.')).toBe(10);
		expect(findStepMinutes('Zugedeckt 5–7 Minuten stocken lassen.')).toBe(7);
		expect(findStepMinutes('Im Ofen 25 Min. backen')).toBe(25);
		expect(findStepMinutes('1 Stunde ziehen lassen')).toBe(60);
		expect(findStepMinutes('Ofen auf 200 °C vorheizen.')).toBeNull();
		expect(findStepMinutes('2 Minutenreis')).toBeNull();
	});

	it('formats a countdown', () => {
		expect(formatCountdown(605)).toBe('10:05');
		expect(formatCountdown(59.2)).toBe('1:00');
		expect(formatCountdown(-3)).toBe('0:00');
	});
});
