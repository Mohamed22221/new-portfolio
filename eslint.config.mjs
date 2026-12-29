import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import unusedImports from "eslint-plugin-unused-imports";
import sonarjs from "eslint-plugin-sonarjs";
import security from "eslint-plugin-security";
import prettier from "eslint-config-prettier/flat";
import unicorn from "eslint-plugin-unicorn";

export default [
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    ignores: [
      "**/.next/**",
      "out/**",
      "build/**",
      "coverage/**",
      "next-env.d.ts",
      "node_modules/**",
      "public/**",
      "**/*.min.*",
      "*.config.{mjs,ts,js}",
      "**/generated/**",
    ],
  },
  {
    plugins: {
      "unused-imports": unusedImports,
      sonarjs,
      security,
      unicorn,
    },
    rules: {
      // ── Naming conventions ─────────────────────────────────────
      "unicorn/filename-case": [
        "error",
        {
          cases: {
            kebabCase: true,
          },
          ignore: ["page.tsx", "layout.tsx", "loading.tsx", "error.tsx", "route.ts"],
        },
      ],
      // ── Tailwind only (see AGENTS.md) ──────────────────────────
      "no-restricted-syntax": [
        "error",
        {
          selector: "JSXAttribute[name.name='style']",
          message: "Use Tailwind utilities instead of inline styles.",
        },
        {
          selector: "ImportDeclaration[source.value=/\\.module\\.(css|scss|sass)$/]",
          message: "Use Tailwind utilities instead of CSS Modules.",
        },
        // ── Semantic HTML (see AGENTS.md) ────────────────────────
        {
          selector: "JSXAttribute[name.name='asChild']",
          message: "Render the real element. Style links with buttonVariants().",
        },
        {
          selector: "JSXAttribute[name.name='data-slot']",
          message: "Remove the shadcn data-slot attribute.",
        },
      ],
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "cn",
              message: "Import cn from @/lib/utils/cn, which knows the custom theme tokens.",
            },
          ],
          patterns: [
            {
              group: [
                "lucide-react",
                "lucide-react/*",
                "@radix-ui/react-icons",
                "react-icons",
                "react-icons/*",
              ],
              message:
                "Use the Figma icons in @/constants/icons/{global,social,skills}. To add one, follow .agents/skills/portfolio-icons/SKILL.md.",
            },
            {
              group: ["radix-ui", "radix-ui/*", "@radix-ui/*", "!@radix-ui/react-icons"],
              message: "Use native semantic HTML elements instead of Radix UI.",
            },
          ],
        },
      ],
      // ── TypeScript correctness ────────────────────────────────────────────
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-empty-object-type": "off",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      "@typescript-eslint/consistent-type-imports": "warn",
      "@next/next/no-img-element": "error",
      "unused-imports/no-unused-imports": "error",

      // ── Bug-catching / Code smells ─────────────────────────────────────────
      "sonarjs/no-identical-functions": "warn",
      "sonarjs/no-inverted-boolean-check": "warn",
      "sonarjs/no-redundant-boolean": "warn",
      "sonarjs/cognitive-complexity": ["warn", 18],

      // ── Security heuristics ────────────────────────────────────────────────
      "security/detect-object-injection": "off",
      "security/detect-non-literal-fs-filename": "warn",
      "security/detect-possible-timing-attacks": "warn",
      "security/detect-child-process": "error",

      // ── General quality ────────────────────────────────────────────────────
      "no-console": ["warn", { allow: ["warn", "error", "info"] }],
      "prefer-const": "error",
      "no-var": "error",
      eqeqeq: ["error", "always"],
      "no-debugger": "error",
      "no-eval": "error",
    },
  },
  {
    files: ["**/*.{js,jsx,mjs,ts,tsx,mts,cts}"],
    rules: { "react-hooks/exhaustive-deps": "warn" },
  },
];
