import { defineConfig } from "eslint/config";
import next from "eslint-config-next";
import firebaseSecurityRules from "@firebase/eslint-plugin-security-rules";

export default defineConfig([
  {
    ignores: ["public/**", ".next/**", ".open-next/**", ".wrangler/**", "worker-configuration.d.ts"],
  },
  {
    extends: [...next],
  },
  firebaseSecurityRules.configs["flat/recommended"],
]);
