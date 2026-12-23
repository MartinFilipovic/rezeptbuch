import { defineEnvVars } from '@sveltejs/kit/env';

const optional = (value: string | undefined) => value || undefined;

export const variables = defineEnvVars({
	DATABASE_URL: {
		schema: optional,
		description: 'Postgres connection string (any provider). If not set, Netlify Database is used in production.'
	},
	POSTGRES_URL: {
		schema: optional,
		description: 'Alternative name for the connection string (set by the Neon integration on Vercel).'
	},
	STORAGE_DATABASE_URL: {
		schema: optional,
		description: 'Connection string when the Vercel storage connection uses the prefix STORAGE.'
	}
});
