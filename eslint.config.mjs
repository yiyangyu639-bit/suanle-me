import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "out/**",
      "dist/**",
      // Next.js 自动生成，含 `/// <reference path="./.next/types/routes.d.ts" />`，
      // 会触发 @typescript-eslint/triple-slash-reference，且每次构建都会被重写
      "next-env.d.ts",
    ],
  },
];

export default eslintConfig;
