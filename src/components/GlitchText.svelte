<script lang="ts">
	let {
		text,
		class: className = '',
		auto = false
	}: { text: string; class?: string; auto?: boolean } = $props();
</script>

<!-- Teks glitch: layer RGB bergeser saat hover, atau otomatis berkala (CSS .glitch-*) -->
<span data-text={text} class="{auto ? 'glitch-auto' : 'glitch-hover'} relative inline-block {className}">
	{text}
</span>
