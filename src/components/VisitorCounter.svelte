<script lang="ts">
	import { onMount } from 'svelte';

	const NAMESPACE = 'boundless.my.id';
	const KEY = 'visitors';

	let count = $state<number | null>(null);

	onMount(() => {
		/* Abacus — penerus drop-in CountAPI (namespace/key, respons { value }). */
		fetch(`https://abacus.jasoncameron.dev/hit/${NAMESPACE}/${KEY}`)
			.then((res) => res.json())
			.then((data) => (count = data.value))
			.catch(() => (count = null));
	});
</script>

<span class="text-sm text-slate-500 dark:text-slate-400">
	Visitors: {count ?? '?'}
</span>
