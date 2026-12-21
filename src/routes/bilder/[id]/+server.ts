import { error } from '@sveltejs/kit';
import { getDb } from '#lib/server/db.ts';
import { getImage } from '#lib/server/images.ts';
import { parseId } from '#lib/server/params.ts';
import type { RequestHandler } from './$types';

/** Serves an uploaded recipe photo. Images never change, so browsers may cache them for long. */
export const GET: RequestHandler = async ({ params }) => {
	const image = await getImage(await getDb(), parseId(params.id));
	if (!image) error(404, 'Bild nicht gefunden');
	return new Response(image.bytes, {
		headers: {
			'content-type': image.contentType,
			'cache-control': 'public, max-age=31536000, immutable'
		}
	});
};
