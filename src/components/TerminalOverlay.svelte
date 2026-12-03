<script lang="ts">
	import { personal } from '$lib/data/personal';
	import { projects } from '$lib/data/projects';

	type Line = { kind: 'cmd' | 'out' | 'ok' | 'err' | 'sys'; text: string };

	const WELCOME: Line[] = [
		{
			kind: 'sys',
			text: 'SYAMSUL.SHELL v2.1 — ketik `help` untuk daftar perintah. Tekan ` atau Esc untuk keluar.'
		}
	];

	const lineClass: Record<Line['kind'], string> = {
		cmd: 'text-slate-100',
		out: 'text-slate-300',
		ok: 'text-emerald-400',
		err: 'text-red-400',
		sys: 'text-primary-400'
	};

	/**
	 * TerminalOverlay — port 1:1 dari sumber React (easter egg tombol `).
	 * Teks SENGAJA tidak diterjemahkan i18n, sama seperti sumber.
	 */
	let open = $state(false);
	let lines = $state<Line[]>(WELCOME);
	let input = $state('');
	let history = $state<string[]>([]);
	let histIndex = $state(-1);
	let inputEl = $state<HTMLInputElement | null>(null);
	let scrollEl = $state<HTMLDivElement | null>(null);

	function close() {
		open = false;
	}

	/* Buka/tutup dengan tombol ` (backtick) atau ~ ; Esc menutup.
	   Jangan re-toggle saat mengetik di input/textarea. */
	function onWindowKey(e: KeyboardEvent) {
		const tag = (e.target as HTMLElement)?.tagName;
		if (tag === 'INPUT' || tag === 'TEXTAREA') return;
		if (e.key === '`' || e.key === '~') {
			e.preventDefault();
			/* Sesi baru: tampilkan banner bila layar sempat dikosongkan (clear) */
			if (!open && lines.length === 0) lines = [...WELCOME];
			open = !open;
		} else if (e.key === 'Escape') {
			open = false;
		}
	}

	$effect(() => {
		if (open) {
			const t = setTimeout(() => inputEl?.focus(), 60);
			return () => clearTimeout(t);
		}
	});

	$effect(() => {
		// Ikuti baris terbaru (scroll ke bawah setiap output berubah)
		void lines.length;
		if (scrollEl) {
			scrollEl.scrollTop = scrollEl.scrollHeight;
		}
	});

	function run(raw: string) {
		const cmd = raw.trim().toLowerCase();
		lines = [...lines, { kind: 'cmd', text: `> ${raw}` }];
		history = [...history, raw];
		histIndex = -1;
		if (!cmd) return;

		const out: Line[] = [];

		switch (cmd) {
			case 'help':
				out.push(
					{ kind: 'ok', text: 'PERINTAH TERSEDIA:' },
					{ kind: 'out', text: '  about       — profil singkat' },
					{ kind: 'out', text: '  skills      — daftar teknologi & level' },
					{ kind: 'out', text: '  projects    — daftar proyek' },
					{ kind: 'out', text: '  contact     — kontak langsung' },
					{ kind: 'out', text: '  social      — tautan media sosial' },
					{ kind: 'out', text: '  whoami      — identitas saat ini' },
					{ kind: 'out', text: '  date        — waktu sistem' },
					{ kind: 'out', text: '  clear       — bersihkan layar' },
					{ kind: 'out', text: '  exit        — tutup terminal' }
				);
				break;
			case 'about':
				out.push(
					{ kind: 'ok', text: `${personal.name} — ${personal.role}` },
					{ kind: 'out', text: personal.bio },
					{ kind: 'out', text: `lokasi: ${personal.location} · domain: ${personal.domain}` }
				);
				break;
			case 'skills':
				out.push({ kind: 'ok', text: 'TEKNOLOGI & LEVEL:' });
				personal.skills.forEach((s) =>
					out.push({ kind: 'out', text: `  ${s.name.padEnd(20)} ${s.level}%` })
				);
				break;
			case 'projects':
				out.push({ kind: 'ok', text: 'DAFTAR PROYEK:' });
				projects.forEach((p) =>
					out.push({ kind: 'out', text: `  ${p.id.toUpperCase()} — ${p.title} [${p.tags.join(', ')}]` })
				);
				out.push({ kind: 'out', text: '  lihat lengkap di /projects' });
				break;
			case 'contact':
				out.push(
					{ kind: 'ok', text: 'KONTAK:' },
					{ kind: 'out', text: `  email : ${personal.email}` },
					{ kind: 'out', text: `  wa    : ${personal.phone}` },
					{ kind: 'out', text: `  web   : ${personal.domain}` }
				);
				break;
			case 'social':
				out.push({ kind: 'ok', text: 'MEDIA SOSIAL:' });
				Object.entries(personal.social).forEach(([k, v]) =>
					out.push({ kind: 'out', text: `  ${k.padEnd(9)} ${v}` })
				);
				break;
			case 'whoami':
				out.push(
					{ kind: 'out', text: `nama   : ${personal.name}` },
					{ kind: 'out', text: `brand  : ${personal.brand}` },
					{ kind: 'out', text: `peran  : ${personal.role}` },
					{ kind: 'ok', text: 'status : hireable — OPEN FOR WORK' }
				);
				break;
			case 'date':
				out.push({
					kind: 'out',
					text: new Date().toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'medium' })
				});
				break;
			case 'clear':
			case 'cls':
				lines = [];
				return;
			case 'exit':
			case 'quit':
				close();
				return;
			case 'sudo':
				out.push({ kind: 'err', text: 'sudo: user tidak ada di file sudoers. Insiden ini akan dilaporkan. 😏' });
				break;
			case 'hack':
				out.push(
					{ kind: 'sys', text: '> membuka koneksi aman ke mainframe...' },
					{ kind: 'sys', text: '> memuat exploit: buffer_overflow_v2.1...' },
					{ kind: 'err', text: '> akses ditolak — firewall teal terlalu kuat. Kembali ke mode hero. 🛡️' }
				);
				break;
			case 'matrix':
				out.push({ kind: 'ok', text: 'rain aktif di background — kamu sudah di dalam Matrix.' });
				break;
			case 'sudo rm -rf':
				out.push({ kind: 'err', text: 'nice try. kamu butuh izin root untuk itu. 💾' });
				break;
			case 'ls':
				out.push({ kind: 'out', text: 'about  skills  projects  contact  social  exit' });
				break;
			default:
				out.push({ kind: 'err', text: `perintah tidak dikenal: '${raw}' — ketik 'help'` });
		}
		lines = [...lines, ...out];
	}

	/* Navigasi riwayat ↑ / ↓ */
	function onInputKeyDown(e: KeyboardEvent) {
		if (e.key === 'ArrowUp') {
			e.preventDefault();
			if (history.length === 0) return;
			const idx = Math.min(histIndex + 1, history.length - 1);
			input = history[history.length - 1 - idx];
			histIndex = idx;
		} else if (e.key === 'ArrowDown') {
			e.preventDefault();
			const idx = Math.max(histIndex - 1, -1);
			input = idx === -1 ? '' : history[history.length - 1 - idx];
			histIndex = idx;
		}
	}

	function onBackdropClick(e: MouseEvent) {
		if (e.target === e.currentTarget) close();
	}

	function onSubmit(e: SubmitEvent) {
		e.preventDefault();
		run(input);
		input = '';
	}
</script>

<svelte:window onkeydown={onWindowKey} />

{#if open}
	<div
		role="dialog"
		aria-modal="true"
		aria-label="Terminal interaktif"
		class="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
		onclick={onBackdropClick}
	>
		<div class="flex h-[70vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-primary-500/40 bg-slate-950 shadow-2xl shadow-primary-500/20">
			<!-- Header -->
			<div class="flex items-center justify-between border-b border-primary-500/25 bg-slate-900/90 px-4 py-2.5">
				<span class="flex items-center gap-1.5">
					<span class="h-2.5 w-2.5 rounded-full bg-red-400/80"></span>
					<span class="h-2.5 w-2.5 rounded-full bg-yellow-400/80"></span>
					<span class="h-2.5 w-2.5 rounded-full bg-emerald-400/80"></span>
					<span class="ml-2 font-mono text-[10px] text-slate-400">
						{personal.brand.toLowerCase()}.shell — ~/portfolio
					</span>
				</span>
				<button
					type="button"
					onclick={close}
					class="font-mono text-[10px] text-slate-400 transition-colors hover:text-red-400"
				>
					[x] close
				</button>
			</div>

			<!-- Output -->
			<div
				bind:this={scrollEl}
				class="flex-1 space-y-1 overflow-y-auto px-4 py-3 font-mono text-xs leading-relaxed"
			>
				{#each lines as l, i (i)}
					<p class="whitespace-pre-wrap {lineClass[l.kind]}">{l.text}</p>
				{/each}
			</div>

			<!-- Input -->
			<form
				onsubmit={onSubmit}
				class="flex items-center gap-2 border-t border-primary-500/25 bg-slate-900/90 px-4 py-3 font-mono text-xs"
			>
				<span class="shrink-0 text-primary-400">&gt;</span>
				<input
					bind:this={inputEl}
					bind:value={input}
					onkeydown={onInputKeyDown}
					autocomplete="off"
					spellcheck={false}
					aria-label="Perintah terminal"
					class="flex-1 bg-transparent text-slate-100 caret-primary-400 outline-none"
				/>
				<span class="animate-blink shrink-0 text-primary-400">▌</span>
			</form>
		</div>
	</div>
{/if}
