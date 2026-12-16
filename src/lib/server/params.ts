import { error } from '@sveltejs/kit';

/** Parses a positive integer route id or throws a 404. */
export function parseId(raw: string): number {
	const id = Number(raw);
	if (!Number.isInteger(id) || id <= 0 || id > 2_147_483_647) error(404, 'Rezept nicht gefunden');
	return id;
}
