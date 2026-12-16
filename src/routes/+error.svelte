<script lang="ts">
	import { page } from '$app/state';
</script>

<div class="card box">
	<h1>{page.status === 404 ? 'Nicht gefunden' : 'Etwas ist schiefgelaufen'}</h1>
	<p>{page.error?.message}</p>
	<a class="btn btn-primary" href="/">Zur Übersicht</a>
</div>

<style>
	.box {
		padding: 2rem;
		margin-top: 2rem;
		text-align: center;
	}
</style>
