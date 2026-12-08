import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["packages/**/*.test.ts", "labs/**/*.test.{ts,tsx}", "tests/**/*.test.ts"],
  },
});
