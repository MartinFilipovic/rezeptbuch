import type { HandleServerError } from '@sveltejs/kit/hooks';

// Log unexpected server errors so they show up in the Netlify function logs
export const handleError: HandleServerError = (input) => {
	if (input.kind === 'unknown') {
		console.error(`[${input.event.request.method} ${input.event.url.pathname}]`, input.error);
	}
};
