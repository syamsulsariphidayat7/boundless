import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		prerender: {
			// SectionNav memakai anchor hash polos (#start, dst.) di semua halaman —
			// di /projects targetnya memang tidak ada, jadi jangan gagalkan
			// prerender karenanya.
			handleMissingId: 'warn'
		},
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			fallback: undefined,
			precompress: false,
			strict: true
		}),
		alias: {
			$components: 'src/components'
		}
	}
};

export default config;
