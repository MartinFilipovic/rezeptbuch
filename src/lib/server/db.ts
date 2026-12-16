import { DATABASE_URL, NETLIFY_DATABASE_URL } from '$app/env/private';
import { dev } from '$app/env';
import { SCHEMA_SQL, seedDatabase } from './schema.ts';

/** Minimal database interface shared by the Postgres (production) and PGlite (local dev) drivers. */
export interface Db {
	query<T = Record<string, unknown>>(text: string, params?: unknown[]): Promise<T[]>;
	exec(text: string): Promise<void>;
}

let dbPromise: Promise<Db> | null = null;

/** Returns a lazily initialised, schema-checked database connection. */
export function getDb(): Promise<Db> {
	dbPromise ??= init().catch((err) => {
		dbPromise = null;
		throw err;
	});
	return dbPromise;
}

async function connect(): Promise<Db> {
	// Netlify DB (Neon) sets NETLIFY_DATABASE_URL automatically; any other Postgres works via DATABASE_URL
	const url = DATABASE_URL || NETLIFY_DATABASE_URL;
	if (url) {
		const { default: postgres } = await import('postgres');
		// prepare: false keeps it compatible with connection poolers (Neon, Supabase)
		const sql = postgres(url, { max: 1, prepare: false, idle_timeout: 20 });
		return {
			query: async (text, params = []) =>
				(await sql.unsafe(text, params as never[])) as unknown as never[],
			exec: async (text) => {
				await sql.unsafe(text);
			}
		};
	}
	if (dev) {
		// Local development without any setup: embedded Postgres (PGlite), stored in .data/
		const { PGlite } = await import('@electric-sql/pglite');
		const { mkdirSync } = await import('node:fs');
		mkdirSync('./.data', { recursive: true });
		const pg = new PGlite('./.data/pglite');
		return {
			query: async (text, params = []) => (await pg.query(text, params)).rows as never[],
			exec: async (text) => {
				await pg.exec(text);
			}
		};
	}
	throw new Error('DATABASE_URL ist nicht gesetzt. Bitte eine Postgres-Datenbank verbinden.');
}

async function init(): Promise<Db> {
	const db = await connect();
	await db.exec(SCHEMA_SQL);
	await seedDatabase(db);
	return db;
}
