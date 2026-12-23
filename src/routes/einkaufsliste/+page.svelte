<script lang="ts">
	import { onMount } from 'svelte';
	import { formatAmount } from '#lib/recipes.ts';
	import {
		shopping,
		loadShopping,
		toggleShoppingItem,
		removeCheckedItems,
		clearShopping
	} from '#lib/shopping.svelte.ts';

	onMount(loadShopping);

	// Open items first, ticked-off items at the end; otherwise in the order they were added.
	const items = $derived([...shopping.items].sort((a, b) => Number(a.checked) - Number(b.checked)));
	const checkedCount = $derived(shopping.items.filter((item) => item.checked).length);
	const recipes = $derived([...new Set(shopping.items.flatMap((item) => item.recipes))]);
	let confirmClear = $state(false);
</script>

<svelte:head><title>Einkaufsliste · Kochbuch für Studis</title></svelte:head>

<div class="intro">
	<h1>🛒 Einkaufsliste</h1>
	<p class="hint">
		Gleiche Zutaten aus mehreren Rezepten werden zusammengezählt. Die Liste ist nur in diesem
		Browser gespeichert, andere sehen sie nicht.
	</p>
</div>

{#if !shopping.loaded}
	<p class="hint">Liste wird geladen …</p>
{:else if shopping.items.length === 0}
	<div class="empty card">
		<p>Deine Einkaufsliste ist leer.</p>
		<p class="hint">Öffne ein Rezept, wähle die Portionen und tippe auf «🛒 Auf die Einkaufsliste».</p>
		<a class="btn btn-primary" href="/">Rezepte ansehen</a>
	</div>
{:else}
	<section class="card list-card">
		<div class="list-head">
			<p class="progress" aria-live="polite">
				<strong>{checkedCount}</strong> von {shopping.items.length} im Korb
			</p>
			<p class="hint from">Für: {recipes.join(', ')}</p>
		</div>
		<ul class="items">
			{#each items as item (item.key)}
				<li class:is-done={item.checked}>
					<label>
						<input
							type="checkbox"
							checked={item.checked}
							onchange={(e) => toggleShoppingItem(item.key, e.currentTarget.checked)}
						/>
						<span class="amount">{formatAmount(item.amount)} {item.unit}</span>
						<span class="name">{item.name}</span>
					</label>
				</li>
			{/each}
		</ul>
		<div class="actions">
			<button class="btn" onclick={removeCheckedItems} disabled={checkedCount === 0}>
				Erledigte entfernen
			</button>
			{#if confirmClear}
				<span class="confirm">
					Ganze Liste leeren?
					<button class="btn btn-danger" onclick={() => { clearShopping(); confirmClear = false; }}>Ja, leeren</button>
					<button class="btn btn-ghost" onclick={() => (confirmClear = false)}>Abbrechen</button>
				</span>
			{:else}
				<button class="btn btn-ghost" onclick={() => (confirmClear = true)}>Liste leeren</button>
			{/if}
		</div>
	</section>
{/if}

<style>
	.intro {
		margin: 1rem 0;
	}

	.empty {
		padding: 1.5rem;
		text-align: center;
	}

	.list-card {
		padding: 1rem 1.25rem;
		max-width: 640px;
	}

	.list-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.25rem 1rem;
		align-items: baseline;
	}

	.progress {
		margin: 0;
	}

	.from {
		margin: 0;
	}

	.items {
		list-style: none;
		padding: 0;
		margin: 0.75rem 0;
	}

	.items li {
		border-bottom: 1px solid var(--border);
	}

	.items label {
		display: grid;
		grid-template-columns: auto 5.5rem 1fr;
		align-items: center;
		gap: 0.75rem;
		padding: 0.65rem 0;
		cursor: pointer;
	}

	.items input {
		width: 1.3rem;
		height: 1.3rem;
	}

	.amount {
		font-weight: 700;
		text-align: right;
	}

	.is-done .amount,
	.is-done .name {
		color: var(--muted);
		text-decoration: line-through;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		align-items: center;
	}

	.confirm {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		align-items: center;
	}
</style>
