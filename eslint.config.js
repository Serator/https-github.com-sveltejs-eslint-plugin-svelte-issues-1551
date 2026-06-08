import js from "@eslint/js";
import svelte from "eslint-plugin-svelte";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import svelteConfig from "./svelte.config.js";

export default defineConfig([
  globalIgnores([".svelte-kit/", ".vercel/"]),
  js.configs.recommended,
  svelte.configs.recommended,

  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
  },

  {
    files: ["**/*.svelte", "**/*.svelte.js"],
    languageOptions: { parserOptions: { svelteConfig } },
  },

  {
    // Override or add rule settings here, such as:
    // 'svelte/button-has-type': 'error'
    rules: {
      "svelte/no-top-level-browser-globals": "error",
    },
  },
]);
