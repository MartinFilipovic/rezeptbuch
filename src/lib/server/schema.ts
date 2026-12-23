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
ALTER TABLE recipes ADD COLUMN IF NOT EXISTS deleted_at TIMESTAMPTZ;
CREATE TABLE IF NOT EXISTS images (
	id SERIAL PRIMARY KEY,
	content_type TEXT NOT NULL,
	data_base64 TEXT NOT NULL,
	created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS app_meta (
	key TEXT PRIMARY KEY,
	value TEXT NOT NULL
);
`;

/** Example recipes (written for this prototype) so the app is not empty on first start. */
export const SEED_RECIPES: RecipeInput[] = [
	{
		title: 'Pasta Aglio e Olio',
		description: 'Der Klassiker für den leeren Kühlschrank: Spaghetti, Knoblauch, Olivenöl, Chili.',
		category: 'Hauptgericht',
		prepMinutes: 15,
		servings: 2,
		costChf: 0.85,
		imageUrl: '/illustrationen/pasta-aglio-olio.svg',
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
		costChf: 3.95,
		imageUrl: '/illustrationen/linsen-dal.svg',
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
		costChf: 4.5,
		imageUrl: '/illustrationen/shakshuka.svg',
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
		costChf: 1.1,
		imageUrl: '/illustrationen/overnight-oats.svg',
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
		costChf: 5.05,
		imageUrl: '/illustrationen/kichererbsen-curry.svg',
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
		costChf: 4.35,
		imageUrl: '/illustrationen/ofenkartoffeln.svg',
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
		costChf: 2.7,
		imageUrl: '/illustrationen/gebratener-reis.svg',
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
		costChf: 2.2,
		imageUrl: '/illustrationen/bananen-pancakes.svg',
		steps: 'Bananen mit einer Gabel zerdrücken.\nEier und Mehl untermischen.\nKleine Pancakes in einer beschichteten Pfanne beidseitig goldbraun backen.\nMit Ahornsirup oder Früchten servieren.',
		ingredients: [
			{ amount: 2, unit: '', name: 'reife Bananen' },
			{ amount: 2, unit: '', name: 'Eier' },
			{ amount: 60, unit: 'g', name: 'Mehl' },
			{ amount: null, unit: '', name: 'Butter oder Öl zum Braten' }
		]
	},
	// Added after the usability test (TP2: «wenig Rezepte»), so search and filters find more.
	{
		title: 'Tomatenrisotto',
		description: 'Cremig, ohne Rahm und mit Zutaten aus dem Vorratsschrank.',
		category: 'Hauptgericht',
		prepMinutes: 35,
		servings: 2,
		costChf: 2.2,
		imageUrl: '/illustrationen/tomatenrisotto.svg',
		steps: 'Zwiebel fein hacken und in Olivenöl glasig dünsten.\nRisottoreis dazugeben und 2 Minuten mitrösten.\nMit Gemüsebouillon und gehackten Tomaten nach und nach ablöschen.\nUnter Rühren etwa 18 Minuten köcheln, bis der Reis cremig ist.\nParmesan unterrühren und mit Salz und Pfeffer abschmecken.',
		ingredients: [
			{ amount: 160, unit: 'g', name: 'Risottoreis' },
			{ amount: 400, unit: 'g', name: 'gehackte Tomaten (Dose)' },
			{ amount: 500, unit: 'ml', name: 'Gemüsebouillon' },
			{ amount: 1, unit: '', name: 'Zwiebel' },
			{ amount: 30, unit: 'g', name: 'Parmesan' },
			{ amount: 2, unit: 'EL', name: 'Olivenöl' }
		]
	},
	{
		title: 'Ofengemüse mit Feta',
		description: 'Alles aufs Blech, der Ofen macht den Rest.',
		category: 'Hauptgericht',
		prepMinutes: 40,
		servings: 2,
		costChf: 5.25,
		imageUrl: '/illustrationen/ofengemuese-feta.svg',
		steps: 'Ofen auf 200 °C vorheizen.\nKartoffeln, Peperoni, Zucchetti und Zwiebel in Stücke schneiden.\nGemüse mit Öl, Salz und Paprikapulver mischen und auf einem Blech verteilen.\nFeta zerbröckeln und darüberstreuen.\nIm Ofen 30 Minuten backen, bis das Gemüse leicht gebräunt ist.',
		ingredients: [
			{ amount: 400, unit: 'g', name: 'Kartoffeln' },
			{ amount: 1, unit: '', name: 'Peperoni' },
			{ amount: 1, unit: '', name: 'Zucchetti' },
			{ amount: 1, unit: '', name: 'rote Zwiebel' },
			{ amount: 150, unit: 'g', name: 'Feta' },
			{ amount: 3, unit: 'EL', name: 'Olivenöl' },
			{ amount: 1, unit: 'TL', name: 'Paprikapulver' }
		]
	},
	{
		title: 'Chili sin Carne',
		description: 'Grosse Portion zum Vorkochen, schmeckt am zweiten Tag noch besser.',
		category: 'Hauptgericht',
		prepMinutes: 40,
		servings: 4,
		costChf: 5.7,
		imageUrl: '/illustrationen/chili-sin-carne.svg',
		steps: 'Zwiebel und Knoblauch hacken und in Öl andünsten.\nPeperoni würfeln und kurz mitbraten.\nKreuzkümmel, Paprika und Chili dazugeben.\nTomaten, Kidneybohnen und Mais (abgespült) dazugeben.\nZugedeckt 25 Minuten köcheln lassen und abschmecken.\nMit Reis oder Brot servieren.',
		ingredients: [
			{ amount: 2, unit: '', name: 'Dosen Kidneybohnen' },
			{ amount: 1, unit: '', name: 'Dose Mais' },
			{ amount: 800, unit: 'g', name: 'gehackte Tomaten (Dose)' },
			{ amount: 1, unit: '', name: 'Peperoni' },
			{ amount: 1, unit: '', name: 'Zwiebel' },
			{ amount: 2, unit: '', name: 'Knoblauchzehen' },
			{ amount: 2, unit: 'TL', name: 'Kreuzkümmel' },
			{ amount: 1, unit: 'TL', name: 'Chilipulver' }
		]
	},
	{
		title: 'Pasta mit Thon-Tomatensauce',
		description: 'Schnell, günstig und mit viel Protein.',
		category: 'Hauptgericht',
		prepMinutes: 20,
		servings: 2,
		costChf: 2.65,
		imageUrl: '/illustrationen/pasta-thon.svg',
		steps: 'Pasta nach Packungsangabe in Salzwasser kochen.\nZwiebel hacken und in Öl andünsten.\nTomaten dazugeben und 10 Minuten köcheln.\nThon abtropfen, zerzupfen und in der Sauce erwärmen.\nMit Oregano, Salz und Pfeffer würzen und mit der Pasta mischen.',
		ingredients: [
			{ amount: 200, unit: 'g', name: 'Penne' },
			{ amount: 1, unit: '', name: 'Dose Thon' },
			{ amount: 400, unit: 'g', name: 'gehackte Tomaten (Dose)' },
			{ amount: 1, unit: '', name: 'Zwiebel' },
			{ amount: 1, unit: 'TL', name: 'Oregano' }
		]
	},
	{
		title: 'Griechischer Salat',
		description: 'Frisch, ohne Kochen und in 10 Minuten bereit.',
		category: 'Salat',
		prepMinutes: 10,
		servings: 2,
		costChf: 4.35,
		imageUrl: '/illustrationen/griechischer-salat.svg',
		steps: 'Tomaten, Gurke und Peperoni in Stücke schneiden.\nZwiebel in feine Ringe schneiden.\nAlles mit Oliven mischen.\nFeta darauflegen, mit Olivenöl, Oregano, Salz und Pfeffer würzen.',
		ingredients: [
			{ amount: 3, unit: '', name: 'Tomaten' },
			{ amount: 0.5, unit: '', name: 'Gurke' },
			{ amount: 1, unit: '', name: 'grüne Peperoni' },
			{ amount: 0.5, unit: '', name: 'rote Zwiebel' },
			{ amount: 100, unit: 'g', name: 'Feta' },
			{ amount: 50, unit: 'g', name: 'schwarze Oliven' },
			{ amount: 2, unit: 'EL', name: 'Olivenöl' }
		]
	},
	{
		title: 'Couscous-Salat',
		description: 'Ideal als Lunch zum Mitnehmen in die Uni.',
		category: 'Salat',
		prepMinutes: 15,
		servings: 2,
		costChf: 4.05,
		imageUrl: '/illustrationen/couscous-salat.svg',
		steps: 'Couscous mit der gleichen Menge heisser Bouillon übergiessen und 5 Minuten quellen lassen.\nGurke, Tomaten und Peterli klein schneiden.\nCouscous mit einer Gabel auflockern.\nGemüse untermischen und mit Zitronensaft, Öl, Salz und Pfeffer abschmecken.',
		ingredients: [
			{ amount: 150, unit: 'g', name: 'Couscous' },
			{ amount: 150, unit: 'ml', name: 'Gemüsebouillon' },
			{ amount: 0.5, unit: '', name: 'Gurke' },
			{ amount: 2, unit: '', name: 'Tomaten' },
			{ amount: 1, unit: 'Bund', name: 'Peterli' },
			{ amount: 1, unit: '', name: 'Zitrone' },
			{ amount: 2, unit: 'EL', name: 'Olivenöl' }
		]
	},
	{
		title: 'Kartoffelsalat',
		description: 'Mit Essig-Öl-Sauce statt Mayonnaise, passt zu allem.',
		category: 'Salat',
		prepMinutes: 35,
		servings: 4,
		costChf: 3.1,
		imageUrl: '/illustrationen/kartoffelsalat.svg',
		steps: 'Kartoffeln mit Schale in Salzwasser 20 Minuten kochen.\nKartoffeln schälen, etwas abkühlen lassen und in Scheiben schneiden.\nZwiebel fein hacken und mit Bouillon, Essig, Senf und Öl verrühren.\nSauce über die warmen Kartoffeln giessen, mischen und 10 Minuten ziehen lassen.\nMit Schnittlauch bestreuen.',
		ingredients: [
			{ amount: 800, unit: 'g', name: 'festkochende Kartoffeln' },
			{ amount: 1, unit: '', name: 'Zwiebel' },
			{ amount: 150, unit: 'ml', name: 'Gemüsebouillon' },
			{ amount: 3, unit: 'EL', name: 'Essig' },
			{ amount: 1, unit: 'TL', name: 'Senf' },
			{ amount: 3, unit: 'EL', name: 'Öl' },
			{ amount: null, unit: '', name: 'Schnittlauch' }
		]
	},
	{
		title: 'Rührei-Wrap',
		description: 'Sättigendes Frühstück, auch für unterwegs.',
		category: 'Frühstück',
		prepMinutes: 10,
		servings: 1,
		costChf: 2.65,
		imageUrl: '/illustrationen/ruehrei-wrap.svg',
		steps: 'Eier mit Salz und Pfeffer verquirlen.\nIn einer Pfanne mit etwas Butter bei mittlerer Hitze 3 Minuten stocken lassen.\nTortilla kurz in der Pfanne erwärmen.\nRührei, Käse und Tomate auf die Tortilla geben und einrollen.',
		ingredients: [
			{ amount: 2, unit: '', name: 'Eier' },
			{ amount: 1, unit: '', name: 'Tortilla' },
			{ amount: 30, unit: 'g', name: 'Reibkäse' },
			{ amount: 1, unit: '', name: 'Tomate' },
			{ amount: null, unit: '', name: 'Butter, Salz, Pfeffer' }
		]
	},
	{
		title: 'Birchermüesli',
		description: 'Der Schweizer Klassiker, am Vorabend vorbereitet.',
		category: 'Frühstück',
		prepMinutes: 10,
		servings: 2,
		costChf: 2.2,
		imageUrl: '/illustrationen/birchermueesli.svg',
		steps: 'Haferflocken mit Milch und Joghurt mischen.\nApfel mit Schale an der Röstiraffel dazureiben.\nMit Zitronensaft und Honig abschmecken.\nÜber Nacht oder mindestens 30 Minuten im Kühlschrank ziehen lassen.\nMit Beeren oder Nüssen servieren.',
		ingredients: [
			{ amount: 80, unit: 'g', name: 'Haferflocken' },
			{ amount: 150, unit: 'ml', name: 'Milch' },
			{ amount: 180, unit: 'g', name: 'Naturjoghurt' },
			{ amount: 1, unit: '', name: 'Apfel' },
			{ amount: 1, unit: 'EL', name: 'Honig' },
			{ amount: 0.5, unit: '', name: 'Zitrone' },
			{ amount: null, unit: '', name: 'Beeren oder Nüsse' }
		]
	},
	{
		title: 'Hummus mit Gemüsesticks',
		description: 'Selbst gemacht für einen Bruchteil vom Ladenpreis.',
		category: 'Snack',
		prepMinutes: 10,
		servings: 4,
		costChf: 3,
		imageUrl: '/illustrationen/hummus.svg',
		steps: 'Kichererbsen abgiessen und etwas Flüssigkeit aufbewahren.\nMit Tahini, Zitronensaft, Knoblauch, Kreuzkümmel und Salz fein pürieren.\nSo viel Flüssigkeit dazugeben, bis der Hummus cremig ist.\nRüebli und Gurke in Stängel schneiden und dazu servieren.',
		ingredients: [
			{ amount: 1, unit: '', name: 'Dose Kichererbsen' },
			{ amount: 2, unit: 'EL', name: 'Tahini' },
			{ amount: 1, unit: '', name: 'Zitrone' },
			{ amount: 1, unit: '', name: 'Knoblauchzehe' },
			{ amount: 0.5, unit: 'TL', name: 'Kreuzkümmel' },
			{ amount: 2, unit: '', name: 'Rüebli' },
			{ amount: 0.5, unit: '', name: 'Gurke' }
		]
	},
	{
		title: 'Bohnen-Quesadillas',
		description: 'Knusprig, käsig und in 15 Minuten fertig.',
		category: 'Snack',
		prepMinutes: 15,
		servings: 2,
		costChf: 7.2,
		imageUrl: '/illustrationen/quesadillas.svg',
		steps: 'Bohnen abspülen und mit einer Gabel grob zerdrücken.\nMit Mais, Paprikapulver und Salz mischen.\nMasse auf die Hälfte jeder Tortilla streichen, Käse darüberstreuen und zuklappen.\nIn einer Pfanne ohne Öl pro Seite 3 Minuten goldbraun braten.\nIn Stücke schneiden und mit Salsa servieren.',
		ingredients: [
			{ amount: 4, unit: '', name: 'Tortillas' },
			{ amount: 1, unit: '', name: 'Dose schwarze Bohnen' },
			{ amount: 100, unit: 'g', name: 'Mais (Dose)' },
			{ amount: 100, unit: 'g', name: 'Reibkäse' },
			{ amount: 1, unit: 'TL', name: 'Paprikapulver' },
			{ amount: null, unit: '', name: 'Salsa' }
		]
	},
	{
		title: 'Apfel-Crumble',
		description: 'Warmes Dessert mit nur fünf Zutaten.',
		category: 'Dessert',
		prepMinutes: 40,
		servings: 4,
		costChf: 3.6,
		imageUrl: '/illustrationen/apfel-crumble.svg',
		steps: 'Ofen auf 180 °C vorheizen.\nÄpfel schälen, in Würfel schneiden, mit Zimt mischen und in eine Gratinform geben.\nMehl, Zucker und kalte Butter mit den Fingern zu Streuseln verreiben.\nStreusel über die Äpfel verteilen.\nIm Ofen 25 Minuten backen, bis die Streusel goldbraun sind.',
		ingredients: [
			{ amount: 4, unit: '', name: 'Äpfel' },
			{ amount: 100, unit: 'g', name: 'Mehl' },
			{ amount: 70, unit: 'g', name: 'Zucker' },
			{ amount: 70, unit: 'g', name: 'Butter' },
			{ amount: 1, unit: 'TL', name: 'Zimt' }
		]
	}
];

/** Inserts the example recipes once, when the recipes table is empty. */
/** Number of example recipes in the first version of the app (before the usability test). */
const FIRST_SEED_COUNT = 8;

/**
 * Inserts the example recipes into an empty database. A database that was seeded with the first
 * 8 recipes receives the newer example recipes once (tracked in app_meta, so deleted examples
 * do not come back).
 */
export async function seedDatabase(db: Db): Promise<void> {
	await removeDuplicateSeeds(db);
	await addSeedIllustrations(db);
	await updateSeedPrices(db);
	const meta: { value: string } | undefined = (
		await db.query<{ value: string }>("SELECT value FROM app_meta WHERE key = 'seed_count'")
	)[0];
	let seeded = meta ? Number(meta.value) : null;
	if (seeded === null) {
		const [{ count }] = await db.query<{ count: number }>('SELECT COUNT(*)::int AS count FROM recipes');
		seeded = count > 0 ? FIRST_SEED_COUNT : 0;
	}
	if (seeded >= SEED_RECIPES.length) return;
	// Claim the seeding first, so two server instances starting at once do not both insert.
	const target = String(SEED_RECIPES.length);
	const claimed = meta
		? await db.query(
				"UPDATE app_meta SET value = $1 WHERE key = 'seed_count' AND value = $2 RETURNING key",
				[target, meta.value]
			)
		: await db.query(
				"INSERT INTO app_meta (key, value) VALUES ('seed_count', $1) ON CONFLICT (key) DO NOTHING RETURNING key",
				[target]
			);
	if (claimed.length === 0) return;
	try {
		for (const recipe of SEED_RECIPES.slice(seeded)) {
			await createRecipe(db, recipe);
		}
	} catch (err) {
		// Give the claim back, so the next start tries again instead of skipping the examples.
		if (meta) {
			await db.query("UPDATE app_meta SET value = $1 WHERE key = 'seed_count'", [meta.value]);
		} else {
			await db.query("DELETE FROM app_meta WHERE key = 'seed_count'");
		}
		throw err;
	}
}

/**
 * One-time cleanup: an earlier version could insert some example recipes twice
 * when two server instances started at the same time. Keeps the oldest copy.
 */
async function removeDuplicateSeeds(db: Db): Promise<void> {
	const claimed = await db.query(
		"INSERT INTO app_meta (key, value) VALUES ('dedupe_seeds_v1', 'done') ON CONFLICT (key) DO NOTHING RETURNING key"
	);
	if (claimed.length === 0) return;
	await db.query(
		`DELETE FROM recipes r USING recipes older
		 WHERE r.title = older.title AND r.description = older.description AND r.id > older.id
		   AND r.title IN (SELECT jsonb_array_elements_text(($1::text)::jsonb))`,
		[JSON.stringify(SEED_RECIPES.map((recipe) => recipe.title))]
	);
}

/**
 * One-time update: example recipes inserted before the illustrations existed get
 * their illustration, but only if nobody has set an own photo in the meantime.
 */
async function addSeedIllustrations(db: Db): Promise<void> {
	const claimed = await db.query(
		"INSERT INTO app_meta (key, value) VALUES ('seed_illustrations_v1', 'done') ON CONFLICT (key) DO NOTHING RETURNING key"
	);
	if (claimed.length === 0) return;
	for (const recipe of SEED_RECIPES) {
		await db.query(
			"UPDATE recipes SET image_url = $1 WHERE title = $2 AND description = $3 AND (image_url IS NULL OR image_url = '')",
			[recipe.imageUrl, recipe.title, recipe.description]
		);
	}
}

/** Costs of the example recipes before the price check of 23.12.2026 (estimated). */
export const ESTIMATED_SEED_COSTS: Record<string, number> = {
	'Pasta Aglio e Olio': 2.5,
	'Linsen-Dal mit Reis': 6,
	'Shakshuka': 5.5,
	'Overnight Oats': 1.5,
	'Kichererbsen-Gemüsecurry': 8,
	'Ofenkartoffeln mit Kräuterquark': 4,
	'Gebratener Reis mit Ei': 4.5,
	'Bananen-Pancakes': 2.5,
	'Tomatenrisotto': 4.5,
	'Ofengemüse mit Feta': 7,
	'Chili sin Carne': 8,
	'Pasta mit Thon-Tomatensauce': 4,
	'Griechischer Salat': 6,
	'Couscous-Salat': 4,
	'Kartoffelsalat': 4.5,
	'Rührei-Wrap': 2.5,
	'Birchermüesli': 3,
	'Hummus mit Gemüsesticks': 4,
	'Bohnen-Quesadillas': 5,
	'Apfel-Crumble': 4
};

/**
 * One-time update: example recipes still carrying the old estimated cost get the cost
 * calculated from Migros prices (23.12.2026). Costs someone changed are kept.
 */
async function updateSeedPrices(db: Db): Promise<void> {
	const claimed = await db.query(
		"INSERT INTO app_meta (key, value) VALUES ('seed_prices_v1', 'done') ON CONFLICT (key) DO NOTHING RETURNING key"
	);
	if (claimed.length === 0) return;
	for (const recipe of SEED_RECIPES) {
		const estimated = ESTIMATED_SEED_COSTS[recipe.title];
		if (estimated === undefined || recipe.costChf === null) continue;
		await db.query(
			'UPDATE recipes SET cost_chf = $1 WHERE title = $2 AND description = $3 AND cost_chf = $4',
			[recipe.costChf, recipe.title, recipe.description, estimated]
		);
	}
}
