import react from "@eslint-react/eslint-plugin";
import globals from "globals";
import ts from "typescript-eslint";
import { defineConfig } from "eslint/config";

export default defineConfig([
	react.configs["recommended-typescript"],
	ts.configs.recommended,
	{
		plugins: {
			react
		},
		languageOptions: {
			globals: {
				...globals.browser,
				...globals.node,
				...globals.jest
			},
			ecmaVersion: 12,
			sourceType: "module",

			parserOptions: {
				ecmaFeatures: {
					jsx: true
				}
			}
		},
		settings: {
			react: {
				version: "detect"
			}
		}
	},
	{
		rules: {
			"no-console": "warn",
			"@typescript-eslint/no-explicit-any": "off",
			"@typescript-eslint/triple-slash-reference": "off",
			"@typescript-eslint/no-require-imports": "off",
			"@eslint-react/exhaustive-deps": "off",
			"@eslint-react/no-array-index-key": "off",
			"@eslint-react/set-state-in-effect": "off"
		}
	},
	{
		files: ["**/*.stories.tsx"],
		rules: {
			"@eslint-react/rules-of-hooks": "off"
		}
	},
	{
		ignores: [
			"storybook-static/**/*",
			"node_modules/**/*",
			"next.config.js",
			"jest.config.js",
			".next/**/*",
			"out/**/*",
			"dist/**/*",
			"local/**/*",
			"cypress",
			"cypress.config.js",
			"exclude/**/*",
			"analyze/**/*",
			"scripts/**/*",
			"devops/**/*",
			"coverage/**/*",
			"eslint.config.js"
		]
	}
]);
