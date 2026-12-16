<script lang="ts">
	import { enhance } from '$app/forms';
	import { CATEGORIES, type FieldErrors, type RecipeFormValues } from '#lib/recipes.ts';

	interface Props {
		values: RecipeFormValues;
		errors?: FieldErrors;
		submitLabel: string;
		cancelHref: string;
	}

	let { values, errors = {}, submitLabel, cancelHref }: Props = $props();

	type Row = { key: number; amount: string; unit: string; name: string };
	let nextKey = 0;
	const toRows = (v: RecipeFormValues): Row[] => {
		const rows = v.ingredients.map((i) => ({ key: nextKey++, ...i }));
		while (rows.length < 3) rows.push({ key: nextKey++, amount: '', unit: '', name: '' });
		return rows;
	};

	// Input values live in the DOM (keyed rows keep them when rows are added or removed).
	let rows = $derived(toRows(values));

	let submitting = $state(false);

	function addRow() {
		rows = [...rows, { key: nextKey++, amount: '', unit: '', name: '' }];
	}

	function removeRow(key: number) {
		rows = rows.filter((r) => r.key !== key);
		if (rows.length === 0) addRow();
	}

	const errorCount = $derived(Object.keys(errors).length);
</script>

<form
	method="POST"
	class="recipe-form"
	novalidate
	use:enhance={() => {
		submitting = true;
		return async ({ update }) => {
			await update({ reset: false });
			submitting = false;
		};
	}}
>
	{#if errorCount > 0}
		<div class="notice notice-error" role="alert">
			Bitte korrigiere {errorCount === 1 ? 'das markierte Feld' : `die ${errorCount} markierten Felder`}.
		</div>
	{/if}

	<section class="card section">
		<h2>Grunddaten</h2>
		<div class="field">
			<label for="title">Titel *</label>
			<input
				id="title"
				name="title"
				value={values.title}
				maxlength="100"
				placeholder="z. B. Pasta mit Tomatensauce"
				aria-invalid={errors.title ? 'true' : undefined}
				aria-describedby={errors.title ? 'title-error' : undefined}
			/>
			{#if errors.title}<p class="error" id="title-error">{errors.title}</p>{/if}
		</div>

		<div class="field">
			<label for="description">Kurzbeschreibung</label>
			<textarea id="description" name="description" rows="2" placeholder="Was macht das Rezept aus?"
				>{values.description}</textarea
			>
		</div>

		<div class="row-3">
			<div class="field">
				<label for="category">Kategorie *</label>
				<select
					id="category"
					name="category"
					value={values.category}
					aria-invalid={errors.category ? 'true' : undefined}
				>
					<option value="" disabled>Bitte wählen</option>
					{#each CATEGORIES as c (c)}<option value={c}>{c}</option>{/each}
				</select>
				{#if errors.category}<p class="error">{errors.category}</p>{/if}
			</div>
			<div class="field">
				<label for="prepMinutes">Zeit (Minuten) *</label>
				<input
					id="prepMinutes"
					name="prepMinutes"
					inputmode="numeric"
					value={values.prepMinutes}
					placeholder="20"
					aria-invalid={errors.prepMinutes ? 'true' : undefined}
				/>
				{#if errors.prepMinutes}<p class="error">{errors.prepMinutes}</p>{/if}
			</div>
			<div class="field">
				<label for="servings">Portionen *</label>
				<input
					id="servings"
					name="servings"
					inputmode="numeric"
					value={values.servings}
					aria-invalid={errors.servings ? 'true' : undefined}
				/>
				{#if errors.servings}<p class="error">{errors.servings}</p>{/if}
			</div>
		</div>

		<div class="row-2">
			<div class="field">
				<label for="costChf">Kosten total (CHF)</label>
				<input
					id="costChf"
					name="costChf"
					inputmode="decimal"
					value={values.costChf}
					placeholder="4.50"
					aria-invalid={errors.costChf ? 'true' : undefined}
				/>
				<p class="hint">Ungefähre Kosten für alle Portionen.</p>
				{#if errors.costChf}<p class="error">{errors.costChf}</p>{/if}
			</div>
			<div class="field">
				<label for="imageUrl">Bild-Adresse (optional)</label>
				<input
					id="imageUrl"
					name="imageUrl"
					type="url"
					value={values.imageUrl}
					placeholder="https://…"
					aria-invalid={errors.imageUrl ? 'true' : undefined}
				/>
				{#if errors.imageUrl}<p class="error">{errors.imageUrl}</p>{/if}
			</div>
		</div>
	</section>

	<section class="card section">
		<h2>Zutaten *</h2>
		<p class="hint">Menge und Einheit sind optional, z. B. «200 g Spaghetti» oder nur «Salz».</p>
		<div class="ingredient-head" aria-hidden="true">
			<span>Menge</span><span>Einheit</span><span>Zutat</span><span></span>
		</div>
		<ul class="ingredients">
			{#each rows as row, i (row.key)}
				<li class="ingredient">
					<input
						name="ingredient_amount"
						value={row.amount}
						inputmode="decimal"
						placeholder={i === 0 ? '200' : undefined}
						aria-label="Menge Zutat {i + 1}"
					/>
					<input name="ingredient_unit" value={row.unit} placeholder={i === 0 ? 'g' : undefined} aria-label="Einheit Zutat {i + 1}" />
					<input
						name="ingredient_name"
						value={row.name}
						placeholder={i === 0 ? 'Spaghetti' : undefined}
						aria-label="Name Zutat {i + 1}"
					/>
					<button
						type="button"
						class="btn btn-ghost remove"
						onclick={() => removeRow(row.key)}
						aria-label="Zutat {i + 1} entfernen"
						title="Zutat entfernen">✕</button
					>
				</li>
			{/each}
		</ul>
		{#if errors.ingredients}<p class="error" role="alert">{errors.ingredients}</p>{/if}
		<button type="button" class="btn" onclick={addRow}>+ Zutat hinzufügen</button>
	</section>

	<section class="card section">
		<h2><label for="steps">Zubereitung *</label></h2>
		<p class="hint">Ein Schritt pro Zeile.</p>
		<textarea
			id="steps"
			name="steps"
			rows="7"
			placeholder={'Wasser aufkochen.\nPasta 10 Minuten kochen.'}
			aria-invalid={errors.steps ? 'true' : undefined}>{values.steps}</textarea
		>
		{#if errors.steps}<p class="error">{errors.steps}</p>{/if}
	</section>

	<div class="actions">
		<a class="btn" href={cancelHref}>Abbrechen</a>
		<button class="btn btn-primary" type="submit" disabled={submitting}>
			{submitting ? 'Speichern …' : submitLabel}
		</button>
	</div>
</form>

<style>
	.recipe-form {
		display: grid;
		gap: 1rem;
	}

	.section {
		padding: 1rem;
	}

	.section h2 {
		font-size: 1.1rem;
	}

	.section h2 label {
		font-size: inherit;
		margin: 0;
	}

	.field {
		margin-bottom: 0.75rem;
	}

	.row-3 {
		display: grid;
		grid-template-columns: 2fr 1fr 1fr;
		gap: 0.75rem;
	}

	.row-2 {
		display: grid;
		grid-template-columns: 1fr 2fr;
		gap: 0.75rem;
	}

	.ingredients {
		list-style: none;
		padding: 0;
		margin: 0 0 0.75rem;
		display: grid;
		gap: 0.5rem;
	}

	.ingredient,
	.ingredient-head {
		display: grid;
		grid-template-columns: 5rem 6rem 1fr 44px;
		gap: 0.5rem;
	}

	.ingredient-head {
		font-size: 0.8rem;
		color: var(--muted);
		font-weight: 600;
		margin: 0.5rem 0 0.25rem;
	}

	.remove {
		padding: 0;
		color: var(--muted);
	}

	.actions {
		display: flex;
		justify-content: flex-end;
		gap: 0.5rem;
		position: sticky;
		bottom: 0;
		padding: 0.75rem 0;
		background: linear-gradient(transparent, var(--bg) 30%);
	}

	@media (max-width: 600px) {
		.row-3,
		.row-2 {
			grid-template-columns: 1fr 1fr;
		}

		.row-3 .field:first-child,
		.row-2 .field:last-child {
			grid-column: 1 / -1;
		}

		.ingredient,
		.ingredient-head {
			grid-template-columns: 4rem 4.5rem 1fr 44px;
		}
	}
</style>
