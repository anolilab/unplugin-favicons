import adapter from "@sveltejs/adapter-auto";
import { sveltekit } from "@sveltejs/kit/vite";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vite";
import faviconsPlugin from "@anolilab/unplugin-favicons/vite";

export default defineConfig({
    plugins: [
        sveltekit({
            // Consult https://svelte.dev/docs/kit/integrations for more information about preprocessors
            preprocess: vitePreprocess(),
            // adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
            adapter: adapter(),
            alias: { $lib: "src/lib" },
        }),
        faviconsPlugin({
            logo: "./static/logo.png",
        }),
    ],
});
