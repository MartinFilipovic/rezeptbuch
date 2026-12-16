<script lang="ts">
	import RecipeForm from '#lib/components/RecipeForm.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head><title>Neues Rezept · Kochbuch für Studis</title></svelte:head>

<a class="back" href="/">← Zurück zur Übersicht</a>
<h1>Neues Rezept erfassen</h1>
<RecipeForm
	values={form?.values ?? data.values}
	errors={form?.errors}
	submitLabel="Rezept speichern"
	cancelHref="/"
/>

<style>
	.back {
		display: inline-block;
		margin: 0.5rem 0 1rem;
	}
</style>
