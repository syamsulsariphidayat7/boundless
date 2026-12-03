/**
 * Data situs non-personal (marquee + layanan) — bagian dari lapisan data.
 * Teks layanan yang terlokalisasi ada di kamus i18n (data.services.items);
 * di sini hanya struktur: ikon, tag, dan urutan. Judul/deskripsi diambil
 * dari kamus berdasarkan indeks.
 */
export const marqueeItems: string[] = [
	'SvelteKit',
	'0x1F6A',
	'React',
	'0xA5',
	'TypeScript',
	'0x7E4C',
	'Node.js',
	'Tailwind CSS',
	'0x3F2B',
	'PostgreSQL',
	'Prisma',
	'GraphQL',
	'0xB9',
	'Docker',
	'Laravel',
	'Livewire',
	'Filament',
	'Figma',
	'CI/CD',
	'REST API',
	'Vercel'
];

export type ServiceIcon = 'code' | 'database' | 'pen' | 'bolt';

export interface Service {
	icon: ServiceIcon;
	tags: string[];
}

export const services: Service[] = [
	{ icon: 'code', tags: ['SvelteKit', 'React', 'TypeScript'] },
	{ icon: 'database', tags: ['Node.js', 'Laravel', 'PostgreSQL'] },
	{ icon: 'pen', tags: ['Figma', 'Tailwind', 'Framer Motion'] },
	{ icon: 'bolt', tags: ['Docker', 'CI/CD', 'Vercel'] }
];

export type ContactIcon = 'mail' | 'whatsapp' | 'pin' | 'globe';

export interface ContactInfo {
	label: string;
	icon: ContactIcon;
	/** Indeks item "Lokasi" yang labelnya terlokalisasi (sumber: i === 2). */
	localizedLabel?: boolean;
}
