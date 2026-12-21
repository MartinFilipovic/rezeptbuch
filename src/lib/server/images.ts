import type { Db } from './db.ts';
import type { FieldErrors, RecipeInput } from '#lib/recipes.ts';

/** Image types accepted for upload. */
export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;

/** Upper limit for an uploaded image (the browser shrinks photos before sending them). */
export const MAX_IMAGE_BYTES = 3 * 1024 * 1024;

function toBase64(bytes: Uint8Array): string {
	let binary = '';
	for (let i = 0; i < bytes.length; i += 0x8000) {
		binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
	}
	return btoa(binary);
}

function fromBase64(text: string): Uint8Array<ArrayBuffer> {
	const binary = atob(text);
	const bytes = new Uint8Array(binary.length);
	for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
	return bytes;
}

/**
 * Images are stored in the database (base64), so the app needs no extra file storage:
 * the same code works with Netlify Database, any Postgres and PGlite.
 */
export async function saveImage(db: Db, contentType: string, bytes: Uint8Array): Promise<number> {
	const [row] = await db.query<{ id: number }>(
		'INSERT INTO images (content_type, data_base64) VALUES ($1, $2) RETURNING id',
		[contentType, toBase64(bytes)]
	);
	return row.id;
}

export async function getImage(
	db: Db,
	id: number
): Promise<{ contentType: string; bytes: Uint8Array<ArrayBuffer> } | null> {
	const [row] = await db.query<{ content_type: string; data_base64: string }>(
		'SELECT content_type, data_base64 FROM images WHERE id = $1',
		[id]
	);
	if (!row) return null;
	return { contentType: row.content_type, bytes: fromBase64(row.data_base64) };
}

/**
 * Applies the image part of the recipe form to the parsed recipe: a newly uploaded photo
 * replaces the current image, «Bild entfernen» removes it. Returns an error message for
 * the form if the upload is not a usable image.
 */
export async function applyImageUpload(
	db: Db,
	form: FormData,
	data: RecipeInput
): Promise<FieldErrors['imageUrl'] | null> {
	if (form.get('removeImage') === '1') data.imageUrl = null;
	const file = form.get('imageFile');
	if (!(file instanceof File) || file.size === 0) return null;
	if (!(IMAGE_TYPES as readonly string[]).includes(file.type))
		return 'Bitte wähle ein Foto im Format JPG, PNG oder WebP.';
	if (file.size > MAX_IMAGE_BYTES) return 'Das Foto ist zu gross (höchstens 3 MB).';
	const id = await saveImage(db, file.type, new Uint8Array(await file.arrayBuffer()));
	data.imageUrl = `/bilder/${id}`;
	return null;
}
