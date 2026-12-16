import { defineEnvVars } from '@sveltejs/kit/env';

const optional = (value: string | undefined) => value || undefined;

export const variables = defineEnvVars({
	DATABASE_URL: {
		schema: optional,
		description: 'Postgres connection string (any provider). Takes precedence over NETLIFY_DATABASE_URL.'
	},
	NETLIFY_DB_URL: {
		schema: optional,
		description: 'Set automatically by Netlify Database (provisioned because @netlify/database is installed).'
	},
	NETLIFY_DATABASE_URL: {
		schema: optional,
		description: 'Set by the legacy Netlify Neon extension.'
	}
});
