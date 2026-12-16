import { defineEnvVars } from '@sveltejs/kit/env';

const optional = (value: string | undefined) => value || undefined;

export const variables = defineEnvVars({
	DATABASE_URL: {
		schema: optional,
		description: 'Postgres connection string (any provider). Takes precedence over NETLIFY_DATABASE_URL.'
	},
	NETLIFY_DATABASE_URL: {
		schema: optional,
		description: 'Set automatically by Netlify DB (Neon).'
	}
});
