// Linter du portfolio : règles recommandées JavaScript/TypeScript, React (hooks, rechargement à chaud)
// et accessibilité (jsx-a11y). Lancer avec `npm run lint` (ou `lint src` avec l'outil global).
import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import jsxA11y from "eslint-plugin-jsx-a11y";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["dist", "node_modules", "public"] },
  {
    files: ["**/*.{ts,tsx}"],
    extends: [js.configs.recommended, ...tseslint.configs.recommended, jsxA11y.flatConfigs.recommended],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      // useI18n est le hook du contexte de langue, exporté avec son fournisseur (schéma habituel).
      "react-refresh/only-export-components": ["warn", { allowConstantExport: true, allowExportNames: ["useI18n"] }],
    },
  },
  {
    // Scripts Node (captures des sites, configuration Vite)
    files: ["scripts/**/*.mjs", "*.config.{js,ts}"],
    extends: [js.configs.recommended],
    languageOptions: { ecmaVersion: 2022, globals: globals.node },
  },
);
