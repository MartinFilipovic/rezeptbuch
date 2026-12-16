<script lang="ts">
	import RecipeForm from '#lib/components/RecipeForm.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head><title>{data.title} bearbeiten · Kochbuch für Studis</title></svelte:head>

<a class="back" href="/rezepte/{data.id}">← Zurück zum Rezept</a>
<h1>Rezept bearbeiten</h1>
<RecipeForm
	values={form?.values ?? data.values}
	errors={form?.errors}
	submitLabel="Änderungen speichern"
	cancelHref="/rezepte/{data.id}"
/>

<style>
	.back {
		display: inline-block;
		margin: 0.5rem 0 1rem;
	}
</style>
