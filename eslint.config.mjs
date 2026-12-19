import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/modules/*/*.repository"],
              message:
                "Repositories are private to their module. Import the module's service or queries instead.",
            },
            {
              group: ["@/modules/*/*.rate-limit", "@/modules/*/*.route-handler"],
              message:
                "This file belongs to a module's internals. Call the module's service, or keep HTTP concerns in app/.",
            },
            {
              regex: "^@/modules/[^/]+$",
              message:
                "Import the public file explicitly (e.g. @/modules/enquiries/enquiry.service) instead of a barrel.",
            },
          ],
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Generated Prisma artifacts and installed tool skills:
    "src/prisma/contract.d.ts",
    "migrations/**",
    ".agents/**",
    ".claude/**",
    ".cursor/**",
    ".devin/**",
  ]),
]);

export default eslintConfig;
