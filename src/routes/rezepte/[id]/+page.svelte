<script lang="ts">
	import { enhance } from '$app/forms';
	import {
		CATEGORY_EMOJI,
		costPerServing,
		formatAmount,
		formatChf,
		scaleAmount,
		splitSteps
	} from '#lib/recipes.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const recipe = $derived(data.recipe);

	// Portion calculator: starts at the recipe's servings, resets when another recipe is shown.
	let servings = $state(0);
	$effect.pre(() => {
		servings = data.recipe.servings;
	});
	const factor = $derived(servings / recipe.servings);
	const steps = $derived(splitSteps(recipe.steps));
	const perServing = $derived(costPerServing(recipe.costChf, recipe.servings));

	let confirmDelete = $state(false);
	let showSaved = $state(true);
</script>

<svelte:head><title>{recipe.title} · Kochbuch für Studis</title></svelte:head>

<a class="back" href="/">← Zurück zur Übersicht</a>

{#if data.saved && showSaved}
	<div class="notice notice-success" role="status">
		<span>{data.saved === 'neu' ? 'Rezept wurde erstellt.' : 'Änderungen wurden gespeichert.'}</span>
		<button class="btn btn-ghost" onclick={() => (showSaved = false)} aria-label="Meldung schliessen">✕</button>
	</div>
{/if}

<article>
	<header class="hero card">
		<div class="thumb">
			{#if recipe.imageUrl}
				<img src={recipe.imageUrl} alt="Foto: {recipe.title}" />
			{:else}
				<span aria-hidden="true">{CATEGORY_EMOJI[recipe.category] ?? '🍽️'}</span>
			{/if}
		</div>
		<div class="hero-body">
			<span class="badge">{recipe.category}</span>
			<h1>{recipe.title}</h1>
			{#if recipe.description}<p>{recipe.description}</p>{/if}
			<ul class="facts">
				<li><strong>{recipe.prepMinutes} Min.</strong><span>Zeit</span></li>
				<li><strong>{recipe.servings}</strong><span>Portionen</span></li>
				<li><strong>{formatChf(perServing)}</strong><span>pro Portion</span></li>
			</ul>
			<div class="toolbar">
				<form method="POST" action="?/favorite" use:enhance>
					<input type="hidden" name="favorite" value={recipe.isFavorite ? '0' : '1'} />
					<button class="btn" class:is-fav={recipe.isFavorite} aria-pressed={recipe.isFavorite}>
						{recipe.isFavorite ? '★ Favorit' : '☆ Favorit'}
					</button>
				</form>
				<a class="btn" href="/rezepte/{recipe.id}/bearbeiten">✎ Bearbeiten</a>
				{#if !confirmDelete}
					<button class="btn" onclick={() => (confirmDelete = true)}>🗑 Löschen</button>
				{/if}
			</div>
			{#if confirmDelete}
				<form method="POST" action="?/delete" class="confirm" use:enhance>
					<p>Rezept «{recipe.title}» wirklich löschen? Das kann nicht rückgängig gemacht werden.</p>
					<button type="button" class="btn" onclick={() => (confirmDelete = false)}>Abbrechen</button>
					<button class="btn btn-danger">Ja, löschen</button>
				</form>
			{/if}
		</div>
	</header>

	<div class="columns">
		<section class="card section">
			<div class="ingredients-head">
				<h2>Zutaten</h2>
				<div class="stepper" role="group" aria-label="Portionen anpassen">
					<button
						class="btn"
						onclick={() => (servings = Math.max(1, servings - 1))}
						disabled={servings <= 1}
						aria-label="Eine Portion weniger">−</button
					>
					<span aria-live="polite"><strong>{servings}</strong> {servings === 1 ? 'Portion' : 'Portionen'}</span>
					<button
						class="btn"
						onclick={() => (servings = Math.min(50, servings + 1))}
						aria-label="Eine Portion mehr">+</button
					>
				</div>
			</div>
			{#if servings !== recipe.servings}
				<p class="hint">
					Mengen umgerechnet von {recipe.servings} auf {servings} Portionen.
					{#if recipe.costChf !== null}Kosten ca. {formatChf(recipe.costChf * factor)}.{/if}
					<button class="link" onclick={() => (servings = recipe.servings)}>Zurücksetzen</button>
				</p>
			{/if}
			<ul class="ingredient-list">
				{#each recipe.ingredients as ing, i (i)}
					<li>
						<span class="amount">{formatAmount(scaleAmount(ing.amount, recipe.servings, servings))} {ing.unit}</span>
						<span>{ing.name}</span>
					</li>
				{/each}
			</ul>
		</section>

		<section class="card section">
			<h2>Zubereitung</h2>
			<ol class="steps">
				{#each steps as step, i (i)}<li>{step}</li>{/each}
			</ol>
		</section>
	</div>
</article>

<style>
	.back {
		display: inline-block;
		margin: 0.5rem 0 1rem;
	}

	.hero {
		display: grid;
		grid-template-columns: 280px 1fr;
		overflow: hidden;
	}

	.thumb {
		background: var(--primary-soft);
		display: grid;
		place-items: center;
		font-size: 5rem;
		min-height: 200px;
	}

	.thumb img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.hero-body {
		padding: 1.25rem;
	}

	.hero-body h1 {
		margin-top: 0.5rem;
	}

	.facts {
		list-style: none;
		padding: 0;
		margin: 1rem 0;
		display: flex;
		gap: 1.5rem;
	}

	.facts li {
		display: flex;
		flex-direction: column;
	}

	.facts span {
		color: var(--muted);
		font-size: 0.85rem;
	}

	.toolbar {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.is-fav {
		color: #b37a00;
		border-color: #e5a000;
		background: #fff7e0;
	}

	.confirm {
		margin-top: 1rem;
		padding: 1rem;
		border-radius: 8px;
		background: var(--danger-soft);
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		align-items: center;
	}

	.confirm p {
		margin: 0;
		width: 100%;
		color: var(--danger);
		font-weight: 600;
	}

	.columns {
		display: grid;
		grid-template-columns: 1fr 1.4fr;
		gap: 1rem;
		margin-top: 1rem;
		align-items: start;
	}

	.section {
		padding: 1rem 1.25rem;
	}

	.ingredients-head {
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.ingredients-head h2 {
		margin: 0;
	}

	.stepper {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.stepper .btn {
		width: 44px;
		padding: 0;
		font-size: 1.25rem;
	}

	.link {
		background: none;
		border: none;
		color: var(--primary-dark);
		text-decoration: underline;
		cursor: pointer;
		font: inherit;
		padding: 0;
	}

	.ingredient-list {
		list-style: none;
		padding: 0;
		margin: 0.75rem 0 0;
	}

	.ingredient-list li {
		display: grid;
		grid-template-columns: 6rem 1fr;
		gap: 0.5rem;
		padding: 0.5rem 0;
		border-bottom: 1px solid var(--border);
	}

	.amount {
		font-weight: 600;
		text-align: right;
	}

	.steps {
		padding-left: 1.25rem;
		margin: 0;
	}

	.steps li {
		padding: 0.4rem 0;
	}

	@media (max-width: 720px) {
		.hero,
		.columns {
			grid-template-columns: 1fr;
		}

		.thumb {
			min-height: 140px;
		}
	}
</style>
