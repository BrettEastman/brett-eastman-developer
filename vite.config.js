import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [tailwindcss(), sveltekit({ adapter: adapter(), preprocess: [vitePreprocess()] })],
	test: {
		include: ['src/**/*.{test,spec}.{js,ts}']
	}
});
