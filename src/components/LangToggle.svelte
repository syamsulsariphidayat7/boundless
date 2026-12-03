<script lang="ts">
	import { lang, type Lang } from '$lib/i18n';

	const options: { value: Lang; label: string }[] = [
		{ value: 'id', label: 'ID' },
		{ value: 'en', label: 'EN' }
	];
</script>

<!-- Toggle bahasa ID/EN — gaya mono kecil, pasangan ThemeToggle di navbar. -->
<div role="group" aria-label="Bahasa / Language" class="flex items-center font-mono text-xs">
	{#each options as opt, i (opt.value)}
		{#if i > 0}
			<span aria-hidden="true" class="text-slate-300 dark:text-slate-600">/</span>
		{/if}
		<button
			type="button"
			onclick={() => lang.set(opt.value)}
			aria-pressed={$lang === opt.value}
			class="rounded px-1 py-0.5 transition-colors {$lang === opt.value
				? 'font-semibold text-primary-600 dark:text-primary-400'
				: 'text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300'}"
		>
			{opt.label}
		</button>
	{/each}
</div>
