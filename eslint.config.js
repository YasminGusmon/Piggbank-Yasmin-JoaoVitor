const tsParser = require("@typescript-eslint/parser")
const tsPlugin = require("@typescript-eslint/eslint-plugin")
const reactPlugin = require("eslint-plugin-react")
const reactHooksPlugin = require("eslint-plugin-react-hooks")
const jsxA11yPlugin = require("eslint-plugin-jsx-a11y")
const nextPlugin = require("@next/eslint-plugin-next")

module.exports = [
  // Global ignores (applies before matching files)
  {
    ignores: [
      "**/node_modules/**",
      "**/.next/**",
      "**/out/**",
      "**/coverage/**",
      "**/public/**",
    ],
  },

  // TypeScript / TSX sources (type-aware rules)
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: "./tsconfig.json",
        tsconfigRootDir: __dirname,
        sourceType: "module",
        ecmaVersion: "latest",
        ecmaFeatures: { jsx: true },
      },
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
      react: reactPlugin,
      "react-hooks": reactHooksPlugin,
      "jsx-a11y": jsxA11yPlugin,
      "@next/next": nextPlugin,
    },
    settings: { react: { version: "detect" } },
    rules: Object.assign(
      {},
      reactPlugin.configs.recommended.rules || {},
      reactHooksPlugin.configs.recommended.rules || {},
      jsxA11yPlugin.configs.recommended.rules || {},
      tsPlugin.configs.recommended.rules || {},
      (nextPlugin.configs && nextPlugin.configs["core-web-vitals"] && nextPlugin.configs["core-web-vitals"].rules) || {},
      {
        "react/react-in-jsx-scope": "off",
        "react/prop-types": "off",
        "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
        "@typescript-eslint/explicit-function-return-type": "off",
      }
    ),
  },

  // JavaScript / JSX files (no type-aware rules)
  {
    files: ["**/*.js", "**/*.cjs", "**/*.mjs", "**/*.jsx"],
    languageOptions: {
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: { jsx: true },
      },
    },
    plugins: {
      react: reactPlugin,
      "react-hooks": reactHooksPlugin,
      "jsx-a11y": jsxA11yPlugin,
      "@next/next": nextPlugin,
    },
    settings: { react: { version: "detect" } },
    rules: Object.assign(
      {},
      reactPlugin.configs.recommended.rules || {},
      reactHooksPlugin.configs.recommended.rules || {},
      jsxA11yPlugin.configs.recommended.rules || {},
      (nextPlugin.configs && nextPlugin.configs["core-web-vitals"] && nextPlugin.configs["core-web-vitals"].rules) || {},
      {
        "react/react-in-jsx-scope": "off",
      }
    ),
  },
]
