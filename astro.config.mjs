// @ts-check
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { redact } from "@tanstack/redact/vite";
import { defineConfig, fontProviders } from "astro/config";

const reactHydrationEntries = [
  "/@astrojs/react/dist/client.js",
  "/@astrojs/react-renderer/dist/client.js",
];

/**
 * Redact hydrates native React SSR HTML, so it must use React's useId strategy.
 * Astro's React renderer passes identifierPrefix but not identifierStrategy.
 *
 * Since @astrojs/react 7.1.10 the hydration code lives in @astrojs/react-renderer,
 * while the old @astrojs/react/dist/client.js only re-exports it.
 *
 * @type {import("vite").Plugin}
 */
const redactReactIdentifierStrategy = {
  name: "redact-react-identifier-strategy",
  enforce: "post",
  transform(code, id) {
    const cleanId = id.split("?")[0].replaceAll("\\", "/");
    if (!reactHydrationEntries.some((entry) => cleanId.endsWith(entry))) return null;

    const needle = 'identifierPrefix: element.getAttribute("prefix"),';
    if (!code.includes(needle)) return null;

    return code.replace(needle, `${needle}\n\t\tidentifierStrategy: "react",`);
  },
};

// https://astro.build/config
export default defineConfig({
  server: {
    host: "0.0.0.0",
    port: 3000,
  },

  integrations: [react()],

  vite: {
    plugins: [
      ...tailwindcss(),
      redact({ environments: ["client"] }),
      redactReactIdentifierStrategy,
    ],
  },

  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Manrope",
      cssVariable: "--font-manrope",
      weights: ["200 800"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Sora",
      cssVariable: "--font-sora",
      weights: ["200 800"],
    },
  ],
});
