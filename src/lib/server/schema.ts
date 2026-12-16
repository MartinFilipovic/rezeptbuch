import type { Db } from './db.ts';
import type { RecipeInput } from '#lib/recipes.ts';
import { createRecipe } from './recipes.ts';

export const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS recipes (
	id SERIAL PRIMARY KEY,
	title TEXT NOT NULL,
	description TEXT NOT NULL DEFAULT '',
	category TEXT NOT NULL,
	prep_minutes INTEGER NOT NULL,
	servings INTEGER NOT NULL,
	cost_chf DOUBLE PRECISION,
	image_url TEXT,
	steps TEXT NOT NULL DEFAULT '',
	is_favorite BOOLEAN NOT NULL DEFAULT FALSE,
	created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
	updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS ingredients (
	id SERIAL PRIMARY KEY,
	recipe_id INTEGER NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
	position INTEGER NOT NULL,
	name TEXT NOT NULL,
	amount DOUBLE PRECISION,
	unit TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS ingredients_recipe_idx ON ingredients(recipe_id);
`;

/** Example recipes (written for this prototype) so the app is not empty on first start. */
export const SEED_RECIPES: RecipeInput[] = [
	{
		title: 'Pasta Aglio e Olio',
		description: 'Der Klassiker für den leeren Kühlschrank: Spaghetti, Knoblauch, Olivenöl, Chili.',
		category: 'Hauptgericht',
		prepMinutes: 15,
		servings: 2,
		costChf: 2.5,
		imageUrl: null,
		steps: 'Spaghetti in reichlich Salzwasser al dente kochen.\nKnoblauch in feine Scheiben schneiden.\nÖl in einer Pfanne erwärmen, Knoblauch und Chili darin goldgelb anbraten.\nPasta abgiessen (etwas Kochwasser aufbewahren) und in der Pfanne mit dem Öl mischen.\nMit Petersilie und Salz abschmecken.',
		ingredients: [
			{ amount: 200, unit: 'g', name: 'Spaghetti' },
			{ amount: 3, unit: '', name: 'Knoblauchzehen' },
			{ amount: 4, unit: 'EL', name: 'Olivenöl' },
			{ amount: 1, unit: 'Prise', name: 'Chiliflocken' },
			{ amount: null, unit: '', name: 'Petersilie, Salz' }
		]
	},
	{
		title: 'Linsen-Dal mit Reis',
		description: 'Günstig, sättigend und perfekt zum Vorkochen für mehrere Tage.',
		category: 'Hauptgericht',
		prepMinutes: 30,
		servings: 4,
		costChf: 6,
		imageUrl: null,
		steps: 'Zwiebel und Knoblauch hacken und in Öl andünsten.\nCurrypulver und Kurkuma kurz mitrösten.\nRote Linsen, Kokosmilch und Wasser dazugeben, 15–20 Minuten köcheln.\nIn der Zwischenzeit den Reis kochen.\nDal mit Salz und Zitronensaft abschmecken und mit Reis servieren.',
		ingredients: [
			{ amount: 250, unit: 'g', name: 'rote Linsen' },
			{ amount: 400, unit: 'ml', name: 'Kokosmilch' },
			{ amount: 500, unit: 'ml', name: 'Wasser' },
			{ amount: 1, unit: '', name: 'Zwiebel' },
			{ amount: 2, unit: '', name: 'Knoblauchzehen' },
			{ amount: 2, unit: 'TL', name: 'Currypulver' },
			{ amount: 1, unit: 'TL', name: 'Kurkuma' },
			{ amount: 250, unit: 'g', name: 'Reis' },
			{ amount: 0.5, unit: '', name: 'Zitrone' }
		]
	},
	{
		title: 'Shakshuka',
		description: 'Eier in würziger Tomatensauce, dazu Brot. Geht auch zum Brunch.',
		category: 'Hauptgericht',
		prepMinutes: 25,
		servings: 2,
		costChf: 5.5,
		imageUrl: null,
		steps: 'Zwiebel und Peperoni in Streifen schneiden und in Öl anbraten.\nKnoblauch, Paprikapulver und Kreuzkümmel dazugeben.\nGehackte Tomaten einrühren und 10 Minuten einköcheln lassen.\nMulden formen, Eier hineinschlagen und zugedeckt 5–7 Minuten stocken lassen.\nMit Brot servieren.',
		ingredients: [
			{ amount: 4, unit: '', name: 'Eier' },
			{ amount: 400, unit: 'g', name: 'gehackte Tomaten (Dose)' },
			{ amount: 1, unit: '', name: 'rote Peperoni' },
			{ amount: 1, unit: '', name: 'Zwiebel' },
			{ amount: 1, unit: '', name: 'Knoblauchzehe' },
			{ amount: 1, unit: 'TL', name: 'Paprikapulver' },
			{ amount: 0.5, unit: 'TL', name: 'Kreuzkümmel' },
			{ amount: null, unit: '', name: 'Brot zum Servieren' }
		]
	},
	{
		title: 'Overnight Oats',
		description: 'Am Vorabend in 5 Minuten vorbereitet, am Morgen direkt mitnehmen.',
		category: 'Frühstück',
		prepMinutes: 5,
		servings: 1,
		costChf: 1.5,
		imageUrl: null,
		steps: 'Haferflocken, Milch und Joghurt in einem Glas mischen.\nHonig und Zimt dazugeben und umrühren.\nÜber Nacht im Kühlschrank quellen lassen.\nAm Morgen mit Früchten toppen.',
		ingredients: [
			{ amount: 50, unit: 'g', name: 'Haferflocken' },
			{ amount: 100, unit: 'ml', name: 'Milch' },
			{ amount: 2, unit: 'EL', name: 'Joghurt nature' },
			{ amount: 1, unit: 'TL', name: 'Honig' },
			{ amount: 1, unit: 'Prise', name: 'Zimt' },
			{ amount: 1, unit: 'Handvoll', name: 'Beeren oder Banane' }
		]
	},
	{
		title: 'Kichererbsen-Gemüsecurry',
		description: 'Vegan, viel Gemüse, reicht für vier Portionen.',
		category: 'Hauptgericht',
		prepMinutes: 30,
		servings: 4,
		costChf: 8,
		imageUrl: null,
		steps: 'Zwiebel hacken und in Öl andünsten.\nCurrypaste kurz mitbraten.\nGemüse klein schneiden und dazugeben.\nKokosmilch und Kichererbsen hinzufügen und 15 Minuten köcheln.\nMit Salz und Limette abschmecken, mit Reis servieren.',
		ingredients: [
			{ amount: 1, unit: 'Dose', name: 'Kichererbsen' },
			{ amount: 400, unit: 'ml', name: 'Kokosmilch' },
			{ amount: 2, unit: 'EL', name: 'rote Currypaste' },
			{ amount: 1, unit: '', name: 'Zwiebel' },
			{ amount: 400, unit: 'g', name: 'gemischtes Gemüse (z. B. Broccoli, Rüebli)' },
			{ amount: 250, unit: 'g', name: 'Reis' }
		]
	},
	{
		title: 'Ofenkartoffeln mit Kräuterquark',
		description: 'Wenig Aufwand: Der Ofen macht die Arbeit.',
		category: 'Hauptgericht',
		prepMinutes: 45,
		servings: 2,
		costChf: 4,
		imageUrl: null,
		steps: 'Ofen auf 200 °C vorheizen.\nKartoffeln waschen, halbieren und mit Öl und Salz mischen.\nAuf dem Blech ca. 35 Minuten backen.\nQuark mit Kräutern, Salz und Pfeffer verrühren.\nKartoffeln mit dem Quark servieren.',
		ingredients: [
			{ amount: 600, unit: 'g', name: 'Kartoffeln' },
			{ amount: 2, unit: 'EL', name: 'Öl' },
			{ amount: 250, unit: 'g', name: 'Magerquark' },
			{ amount: 2, unit: 'EL', name: 'gehackte Kräuter' },
			{ amount: null, unit: '', name: 'Salz, Pfeffer' }
		]
	},
	{
		title: 'Gebratener Reis mit Ei',
		description: 'Resteverwertung für gekochten Reis vom Vortag.',
		category: 'Hauptgericht',
		prepMinutes: 20,
		servings: 2,
		costChf: 4.5,
		imageUrl: null,
		steps: 'Gemüse klein schneiden.\nÖl in einer Pfanne stark erhitzen, Gemüse anbraten.\nReis dazugeben und unter Rühren knusprig braten.\nReis zur Seite schieben, Eier in die Pfanne geben und stocken lassen, dann untermischen.\nMit Sojasauce abschmecken.',
		ingredients: [
			{ amount: 300, unit: 'g', name: 'gekochter Reis (vom Vortag)' },
			{ amount: 2, unit: '', name: 'Eier' },
			{ amount: 200, unit: 'g', name: 'Gemüse (z. B. Erbsen, Rüebli, Lauch)' },
			{ amount: 2, unit: 'EL', name: 'Sojasauce' },
			{ amount: 1, unit: 'EL', name: 'Öl' }
		]
	},
	{
		title: 'Bananen-Pancakes',
		description: 'Nur drei Grundzutaten, ideal für überreife Bananen.',
		category: 'Dessert',
		prepMinutes: 15,
		servings: 2,
		costChf: 2.5,
		imageUrl: null,
		steps: 'Bananen mit einer Gabel zerdrücken.\nEier und Mehl untermischen.\nKleine Pancakes in einer beschichteten Pfanne beidseitig goldbraun backen.\nMit Ahornsirup oder Früchten servieren.',
		ingredients: [
			{ amount: 2, unit: '', name: 'reife Bananen' },
			{ amount: 2, unit: '', name: 'Eier' },
			{ amount: 60, unit: 'g', name: 'Mehl' },
			{ amount: null, unit: '', name: 'Butter oder Öl zum Braten' }
		]
	}
];

/** Inserts the example recipes once, when the recipes table is empty. */
export async function seedDatabase(db: Db): Promise<void> {
	const [{ count }] = await db.query<{ count: number }>('SELECT COUNT(*)::int AS count FROM recipes');
	if (count > 0) return;
	for (const recipe of SEED_RECIPES) {
		await createRecipe(db, recipe);
	}
}
