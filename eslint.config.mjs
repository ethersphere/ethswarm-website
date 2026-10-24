import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "@next/next/no-img-element": "off",
    },
  },
  {
    ignores: [".next/**", "out/**", "public/pagefind/**", "public/hero/**", "node_modules/**", "next-env.d.ts", "playwright-report/**", "test-results/**"],
  },
];

export default config;
