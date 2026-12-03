<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import '../app.css';
	import { lang } from '$lib/i18n';
	import NetworkBackground from '$components/NetworkBackground.svelte';
	import SmoothScroll from '$components/SmoothScroll.svelte';
	import ScrollProgress from '$components/ScrollProgress.svelte';
	import LoadingScreen from '$components/LoadingScreen.svelte';
	import CustomCursor from '$components/CustomCursor.svelte';
	import Scanlines from '$components/Scanlines.svelte';
	import Navbar from '$components/Navbar.svelte';
	import Footer from '$components/Footer.svelte';
	import BackToTop from '$components/BackToTop.svelte';
	import SoundToggle from '$components/SoundToggle.svelte';
	import GlobalSoundFX from '$components/GlobalSoundFX.svelte';
	import Telemetry from '$components/Telemetry.svelte';
	import SectionNav from '$components/SectionNav.svelte';
	import TerminalOverlay from '$components/TerminalOverlay.svelte';
	import InstallPrompt from '$components/InstallPrompt.svelte';

	let { children }: { children: Snippet } = $props();

	onMount(() => {
		lang.init();
		/* Registrasi service worker (Serwist) — hanya produksi, setara
		   SerwistProvider di sumber. */
		if (import.meta.env.PROD && 'serviceWorker' in navigator) {
			navigator.serviceWorker.register('/sw.js').catch(() => {
				/* abaikan — situs tetap berfungsi tanpa SW */
			});
		}
	});
</script>

<NetworkBackground />
<SmoothScroll />
<ScrollProgress />
<LoadingScreen />
<CustomCursor />
<Scanlines />
<div aria-hidden="true" class="noise pointer-events-none fixed inset-0 z-[15] opacity-[0.035]"></div>
<Navbar />
<main class="relative z-10 min-h-screen pb-20 md:pb-0">
	{@render children()}
</main>
<Footer />
<BackToTop />
<SoundToggle />
<GlobalSoundFX />
<Telemetry />
<SectionNav />
<TerminalOverlay />
<InstallPrompt />
