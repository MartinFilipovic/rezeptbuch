import { DATABASE_URL, POSTGRES_URL, STORAGE_DATABASE_URL } from '$app/env/private';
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
	const connectionString = DATABASE_URL ?? STORAGE_DATABASE_URL ?? POSTGRES_URL;
	if (connectionString) {
		// Any Postgres (e.g. Neon, Supabase) via connection string
		const { default: postgres } = await import('postgres');
		// prepare: false keeps it compatible with connection poolers
		const sql = postgres(connectionString, { max: 1, prepare: false, idle_timeout: 20, onnotice: () => {} });
		return {
			query: async (text, params = []) =>
				(await sql.unsafe(text, params as never[])) as unknown as never[],
			exec: async (text) => {
				await sql.unsafe(text);
			}
		};
	}
	if (dev) {
		// Local development without any setup: embedded Postgres (PGlite), stored in .pglite/
		const { PGlite } = await import('@electric-sql/pglite');
		const pg = new PGlite('./.pglite');
		return {
			query: async (text, params = []) => (await pg.query(text, params)).rows as never[],
			exec: async (text) => {
				await pg.exec(text);
			}
		};
	}
	// Netlify Database: connection and driver are configured by Netlify at runtime
	const { getDatabase } = await import('@netlify/database');
	const { sql } = getDatabase();
	const query = async (text: string, params: unknown[] = []) =>
		(await sql.unsafe(text, params as never[], { rowMode: 'object' })) as unknown as never[];
	return {
		query,
		// the serverless driver runs one statement per request
		exec: async (text) => {
			for (const statement of text.split(';').map((s) => s.trim()).filter(Boolean)) {
				await query(statement);
			}
		}
	};
}

async function init(): Promise<Db> {
	const db = await connect();
	await db.exec(SCHEMA_SQL);
	await seedDatabase(db);
	return db;
}
