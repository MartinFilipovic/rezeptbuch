import { describe, it, expect } from 'vitest';
import { addToList, itemKey, parseStoredList } from './shopping.ts';

const pasta = {
	title: 'Pasta',
	servings: 2,
	ingredients: [
		{ amount: 200, unit: 'g', name: 'Spaghetti' },
		{ amount: 3, unit: '', name: 'Knoblauchzehen' },
		{ amount: null, unit: '', name: 'Salz' }
	]
};
const salat = {
	title: 'Salat',
	servings: 4,
	ingredients: [
		{ amount: 2, unit: '', name: ' knoblauchzehen ' },
		{ amount: 100, unit: 'g', name: 'Feta' },
		{ amount: null, unit: '', name: 'Salz' }
	]
};

describe('shopping list', () => {
	it('converts amounts to the wanted servings', () => {
		const list = addToList([], pasta, 4);
		expect(list.find((i) => i.name === 'Spaghetti')?.amount).toBe(400);
		expect(list.find((i) => i.name === 'Salz')?.amount).toBeNull();
	});

	it('adds up the same ingredient from several recipes', () => {
		const list = addToList(addToList([], pasta, 2), salat, 4);
		const garlic = list.filter((i) => i.key === itemKey('Knoblauchzehen', ''));
		expect(garlic).toHaveLength(1);
		expect(garlic[0].amount).toBe(5);
		expect(garlic[0].recipes).toEqual(['Pasta', 'Salat']);
		expect(list.filter((i) => i.name === 'Salz')).toHaveLength(1);
		expect(list).toHaveLength(4);
	});

	it('does not change the given list and unchecks re-added items', () => {
		const first = addToList([], pasta, 2).map((i) => ({ ...i, checked: true }));
		const second = addToList(first, pasta, 2);
		expect(first.every((i) => i.checked)).toBe(true);
		expect(second.find((i) => i.name === 'Spaghetti')).toMatchObject({ amount: 400, checked: false });
	});

	it('ignores broken stored data', () => {
		expect(parseStoredList(null)).toEqual([]);
		expect(parseStoredList('kein json')).toEqual([]);
		expect(parseStoredList('[{"key":1}]')).toEqual([]);
		const stored = JSON.stringify(addToList([], pasta, 2));
		expect(parseStoredList(stored)).toHaveLength(3);
	});
});
