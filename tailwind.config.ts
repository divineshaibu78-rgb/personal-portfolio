import type { Config } from 'tailwindcss';
export default { content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'], darkMode: 'class', theme: { extend: { colors: { accent: 'var(--accent)' }, fontFamily: { sans: ['var(--font-inter)'], display: ['var(--font-space)'] } } }, plugins: [] } satisfies Config;
