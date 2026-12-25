<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import { page } from '$app/state';
	import { onMount } from 'svelte';
	import { shopping, loadShopping } from '#lib/shopping.svelte.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const onFavorites = $derived(page.url.pathname === '/' && page.url.searchParams.has('favoriten'));
	const onList = $derived(page.url.pathname === '/' && !onFavorites);
	const onNew = $derived(page.url.pathname === '/rezepte/neu');
	const onShopping = $derived(page.url.pathname === '/einkaufsliste');
	const openItems = $derived(shopping.items.filter((item) => !item.checked).length);

	onMount(loadShopping);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Kochbuch für Studis</title>
</svelte:head>

<header class="site-header">
	<div class="container header-inner">
		<a href="/" class="logo">🍳 <span>Kochbuch für Studis</span></a>
		<nav aria-label="Hauptnavigation">
			<a href="/" aria-current={onList ? 'page' : undefined}>Rezepte</a>
			<a href="/?favoriten=1" aria-current={onFavorites ? 'page' : undefined}>Favoriten</a>
			<a href="/einkaufsliste" aria-current={onShopping ? 'page' : undefined} aria-label="Einkaufsliste{openItems ? `, ${openItems} offen` : ''}"
				>🛒<span class="long cart-label">Einkaufsliste</span>{#if openItems}<span class="count">{openItems}</span>{/if}</a
			>
			<a href="/rezepte/neu" class="nav-new" aria-current={onNew ? 'page' : undefined}>+ Neu<span class="long">es Rezept</span></a>
		</nav>
	</div>
</header>

<main class="container">
	{@render children()}
</main>

<footer class="container site-footer">Prototyp · Modul Prototyping HS26 · ZHAW</footer>

<style>
	.site-header {
		background: var(--surface);
		border-bottom: 1px solid var(--border);
		position: sticky;
		top: 0;
		z-index: 10;
	}

	.header-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		flex-wrap: wrap;
		padding-block: 0.5rem;
	}

	.logo {
		font-weight: 800;
		font-size: 1.15rem;
		color: var(--text);
		text-decoration: none;
	}

	nav {
		display: flex;
		gap: 0.25rem;
		flex-wrap: wrap;
	}

	nav a {
		padding: 0.5rem 0.75rem;
		border-radius: 999px;
		text-decoration: none;
		color: var(--text);
		font-weight: 600;
	}

	nav a:hover {
		background: var(--primary-soft);
	}

	nav a[aria-current='page'] {
		background: var(--primary-soft);
		color: var(--primary-dark);
	}

	.count {
		display: inline-block;
		min-width: 1.3rem;
		margin-left: 0.3rem;
		padding: 0 0.35rem;
		border-radius: 999px;
		background: var(--primary);
		color: #fff;
		font-size: 0.75rem;
		text-align: center;
	}

	nav a.nav-new {
		background: var(--primary);
		color: #fff;
	}

	nav a.nav-new:hover,
	nav a.nav-new[aria-current='page'] {
		background: var(--primary-dark);
		color: #fff;
	}

	.site-footer {
		color: var(--muted);
		font-size: 0.8rem;
		text-align: center;
		padding-block: 2rem;
	}

	.cart-label {
		margin-left: 0.3em;
	}

	@media (max-width: 520px) {
		.header-inner {
			flex-wrap: nowrap;
			gap: 0.25rem;
		}

		.logo span {
			display: none;
		}

		.long {
			display: none;
		}

		nav a {
			padding: 0.4rem 0.55rem;
			font-size: 0.9rem;
		}
	}
</style>
