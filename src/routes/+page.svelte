<script lang="ts">
	import {
		CATEGORIES,
		SORT_OPTIONS,
		CATEGORY_EMOJI,
		MAX_COST_OPTIONS,
		MAX_MINUTES_OPTIONS,
		costPerServing,
		formatChf
	} from '#lib/recipes.ts';
	import { page } from '$app/state';
	import { enhance } from '$app/forms';
	import { listState } from '#lib/list-state.svelte.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const hasFilter = $derived(
		Boolean(data.filter.q || data.filter.category || data.filter.maxCost || data.filter.maxMinutes)
	);

	const stats = $derived.by(() => {
		const prices = data.recipes
			.map((r) => costPerServing(r.costChf, r.servings))
			.filter((p): p is number => p !== null);
		const minutes = data.recipes.map((r) => r.prepMinutes);
		return {
			count: data.recipes.length,
			cheapest: prices.length ? Math.min(...prices) : null,
			fastest: minutes.length ? Math.min(...minutes) : null
		};
	});

	// Remember this overview (with search and filters) for «Zurück zur Übersicht».
	$effect(() => {
		const params = new URLSearchParams(page.url.search);
		params.delete('geloescht');
		params.delete('rezept');
		const query = params.toString();
		listState.url = query ? `/?${query}` : '/';
	});
</script>

<svelte:head>
	<title>{data.filter.favorites ? 'Favoriten' : 'Rezepte'} · Kochbuch für Studis</title>
</svelte:head>

{#if data.deleted}
	<div class="notice notice-success" role="status">
		<span>«{data.deleted}» wurde gelöscht.</span>
		<span class="notice-actions">
			{#if data.deletedId}
				<form method="POST" action="?/restore">
					<input type="hidden" name="id" value={data.deletedId} />
					<button class="btn">↶ Rückgängig</button>
				</form>
			{/if}
			<a href={data.filter.favorites ? '/?favoriten=1' : '/'}>Schliessen</a>
		</span>
	</div>
{/if}

{#if data.filter.favorites}
	<div class="intro">
		<h1>★ Deine Favoriten</h1>
		<p class="hint">Rezepte, die du mit einem Stern markiert hast.</p>
	</div>
{:else}
	<section class="hero">
		<div class="hero-text">
			<h1>Günstig &amp; schnell kochen</h1>
			<p>Rezepte für den Studi-Alltag: Du siehst sofort, wie lange ein Gericht dauert und was eine Portion kostet.</p>
			{#if !hasFilter && stats.count > 0}
				<ul class="stats">
					<li><strong>{stats.count}</strong> Rezepte</li>
					{#if stats.cheapest !== null}<li>ab <strong>{formatChf(stats.cheapest)}</strong> / Portion</li>{/if}
					{#if stats.fastest !== null}<li>ab <strong>{stats.fastest} Min.</strong></li>{/if}
				</ul>
				<p class="price-note">Preise: benötigter Anteil der Zutaten, günstige Migros-Produkte (Stand Dezember 2026).</p>
			{/if}
		</div>
		<div class="hero-art" aria-hidden="true">
			<img src="/illustrationen/shakshuka.svg" alt="" />
			<img src="/illustrationen/griechischer-salat.svg" alt="" />
			<img src="/illustrationen/bananen-pancakes.svg" alt="" />
		</div>
	</section>
{/if}

<form method="GET" class="filters card" data-sveltekit-keepfocus>
	{#if data.filter.favorites}<input type="hidden" name="favoriten" value="1" />{/if}
	<div class="search">
		<label for="q" class="visually-hidden">Suche</label>
		<input
			id="q"
			name="q"
			type="search"
			placeholder="Suche nach Rezept oder Zutat, z. B. «Linsen»"
			value={data.filter.q}
		/>
	</div>
	<div>
		<label for="kategorie" class="visually-hidden">Kategorie</label>
		<select id="kategorie" name="kategorie" value={data.filter.category}>
			<option value="">Alle Kategorien</option>
			{#each CATEGORIES as c (c)}<option value={c}>{c}</option>{/each}
		</select>
	</div>
	<div>
		<label for="maxpreis" class="visually-hidden">Preis pro Portion</label>
		<select id="maxpreis" name="maxpreis" value={data.filter.maxCost ?? ''}>
			<option value="">Jeder Preis</option>
			{#each MAX_COST_OPTIONS as chf (chf)}<option value={chf}>bis {chf} CHF / Portion</option>{/each}
		</select>
	</div>
	<div>
		<label for="maxzeit" class="visually-hidden">Zeit</label>
		<select id="maxzeit" name="maxzeit" value={data.filter.maxMinutes ?? ''}>
			<option value="">Jede Zeit</option>
			{#each MAX_MINUTES_OPTIONS as min (min)}<option value={min}>bis {min} Min.</option>{/each}
		</select>
	</div>
	<div>
		<label for="sortierung" class="visually-hidden">Sortierung</label>
		<select id="sortierung" name="sortierung" value={data.filter.sort}>
			{#each Object.entries(SORT_OPTIONS) as [key, label] (key)}<option value={key}>{label}</option>{/each}
		</select>
	</div>
	<button class="btn btn-primary" type="submit">Suchen</button>
</form>

<p class="count" aria-live="polite">
	{data.recipes.length}
	{data.recipes.length === 1 ? 'Rezept' : 'Rezepte'}
	{#if hasFilter}
		gefunden · <a href={data.filter.favorites ? '/?favoriten=1' : '/'}>Filter zurücksetzen</a>
	{/if}
</p>

{#if data.recipes.length === 0}
	<div class="empty card">
		{#if data.filter.favorites && !hasFilter}
			<p>Du hast noch keine Favoriten. Öffne ein Rezept und tippe auf «☆ Favorit».</p>
			<a class="btn" href="/">Zu allen Rezepten</a>
		{:else if hasFilter}
			<p>Kein Rezept passt zu deiner Suche.</p>
			<a class="btn" href={data.filter.favorites ? '/?favoriten=1' : '/'}>Filter zurücksetzen</a>
		{:else}
			<p>Noch keine Rezepte vorhanden.</p>
			<a class="btn btn-primary" href="/rezepte/neu">Erstes Rezept erfassen</a>
		{/if}
	</div>
{:else}
	<ul class="grid">
		{#each data.recipes as recipe (recipe.id)}
			{@const perServing = costPerServing(recipe.costChf, recipe.servings)}
			<li>
				<a class="recipe card" href="/rezepte/{recipe.id}">
					<div class="thumb">
						{#if recipe.imageUrl}
							<img src={recipe.imageUrl} alt="" loading="lazy" />
						{:else}
							<span aria-hidden="true">{CATEGORY_EMOJI[recipe.category] ?? '🍽️'}</span>
						{/if}
					</div>
					<div class="body">
						<span class="badge" data-category={recipe.category}>{recipe.category}</span>
						<h2>{recipe.title}</h2>
						<p class="meta">
							<span>⏱ {recipe.prepMinutes} Min.</span>
							{#if perServing !== null}<span>💰 {formatChf(perServing)} / Portion</span>{/if}
						</p>
					</div>
				</a>
				<form method="POST" action="?/favorite" class="fav-form" use:enhance>
					<input type="hidden" name="id" value={recipe.id} />
					<input type="hidden" name="favorite" value={recipe.isFavorite ? '0' : '1'} />
					<button
						class="fav"
						class:active={recipe.isFavorite}
						aria-pressed={recipe.isFavorite}
						aria-label={recipe.isFavorite ? `«${recipe.title}» aus Favoriten entfernen` : `«${recipe.title}» als Favorit merken`}
						title={recipe.isFavorite ? 'Aus Favoriten entfernen' : 'Als Favorit merken'}
					>{recipe.isFavorite ? '★' : '☆'}</button>
				</form>
			</li>
		{/each}
	</ul>
{/if}

<style>
	.intro {
		margin: 1rem 0;
	}

	.hero {
		display: grid;
		grid-template-columns: 1fr auto;
		align-items: center;
		gap: 1.5rem;
		margin: 1rem 0 1.25rem;
		padding: 1.5rem 1.75rem;
		border-radius: 16px;
		background: linear-gradient(120deg, #fff3e6 0%, #fde3d0 60%, #f9d6c2 100%);
	}

	.hero h1 {
		margin: 0 0 0.4rem;
		font-size: 1.9rem;
	}

	.hero p {
		margin: 0;
		color: #5b4a3f;
		max-width: 34rem;
	}

	.stats {
		list-style: none;
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		padding: 0;
		margin: 1rem 0 0;
	}

	.stats li {
		background: #fff;
		border-radius: 999px;
		padding: 0.3rem 0.8rem;
		font-size: 0.9rem;
		color: #5b4a3f;
		box-shadow: 0 1px 3px #0000000f;
	}

	.hero .price-note {
		margin-top: 0.6rem;
		font-size: 0.8rem;
		color: #7a685c;
	}

	.stats strong {
		color: var(--primary-dark);
	}

	.hero-art {
		display: flex;
	}

	.hero-art img {
		width: 120px;
		height: 120px;
		object-fit: cover;
		border-radius: 50%;
		border: 4px solid #fff;
		box-shadow: 0 2px 8px #0000001a;
	}

	.hero-art img + img {
		margin-left: -28px;
	}

	@media (max-width: 760px) {
		.hero {
			grid-template-columns: 1fr;
			padding: 1.25rem;
		}

		.hero h1 {
			font-size: 1.5rem;
		}

		.hero-art {
			display: none;
		}
	}

	.filters {
		display: grid;
		grid-template-columns: repeat(4, 1fr) auto;
		gap: 0.5rem;
		padding: 0.75rem;
	}

	.notice-actions {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.notice-actions form {
		margin: 0;
	}

	.search {
		grid-column: 1 / -1;
	}

	.count {
		color: var(--muted);
		margin: 1rem 0 0.5rem;
	}

	.grid {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
		gap: 1rem;
	}

	.grid li {
		position: relative;
	}

	.recipe {
		display: block;
		height: 100%;
		color: inherit;
		text-decoration: none;
		overflow: hidden;
		transition: transform 0.1s;
	}

	.recipe:hover {
		transform: translateY(-2px);
		border-color: var(--primary);
	}

	.thumb {
		position: relative;
		aspect-ratio: 16 / 10;
		overflow: hidden;
		background: var(--primary-soft);
		display: grid;
		place-items: center;
		font-size: 3rem;
	}

	.thumb img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.fav-form {
		position: absolute;
		top: 0.6rem;
		right: 0.6rem;
		margin: 0;
	}

	.fav {
		font-size: 1.3rem;
		line-height: 1;
		color: #8a7a6e;
		background: #ffffffe6;
		border: none;
		border-radius: 999px;
		width: 2.5rem;
		height: 2.5rem;
		display: grid;
		place-items: center;
		cursor: pointer;
		box-shadow: 0 1px 4px #0000001f;
	}

	.fav:hover {
		color: #e5a000;
	}

	.fav.active {
		color: #e5a000;
	}

	.body {
		padding: 0.75rem 1rem 1rem;
	}

	.body h2 {
		font-size: 1.1rem;
		margin: 0.4rem 0;
	}

	.meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1rem;
		color: var(--muted);
		font-size: 0.9rem;
		margin: 0;
	}

	.empty {
		padding: 2rem;
		text-align: center;
	}

	@media (max-width: 700px) {
		.filters {
			grid-template-columns: 1fr 1fr;
		}

		.search {
			grid-column: 1 / -1;
		}

		.filters button {
			grid-column: 1 / -1;
		}
	}
</style>
