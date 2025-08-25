import { dirname } from "path"
import { fileURLToPath } from "url"
import { FlatCompat } from "@eslint/eslintrc"

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const compat = new FlatCompat({
  baseDirectory: __dirname,
})

const eslintConfig = [
  // Extends do Next + TypeScript
  ...compat.extends("next/core-web-vitals", "next/typescript"),

  // Integração com Prettier
  ...compat.extends("plugin:prettier/recommended"),

  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],
    rules: {
      // Regras do Prettier (incluindo indentação)
      "prettier/prettier": [
        "error",
        {
          endOfLine: "auto",
          tabWidth: 2,
          semi: false,
          singleQuote: true,
          trailingComma: "es5",
          printWidth: 80,
        },
      ],
    },
  },
]

export default eslintConfig
