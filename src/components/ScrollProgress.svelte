<script lang="ts">
	import { Spring } from 'svelte/motion';
	import { pageProgress } from '$lib/scroll';

	const progress = pageProgress();
	const scaleX = new Spring(0, { stiffness: 110, damping: 28, precision: 0.001 });

	$effect(() => {
		scaleX.target = $progress;
	});
</script>

<div
	aria-hidden="true"
	class="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-primary-500 via-teal-400 to-indigo-400"
	style="transform: scaleX({scaleX.current});"
></div>
