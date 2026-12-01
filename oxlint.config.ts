import { defineConfig } from "oxlint";
import antiSlop from "ultracite/oxlint/anti-slop";
import core from "ultracite/oxlint/core";
import { jsPluginSettings, selectJsPlugins } from "ultracite/oxlint/js-plugins";

const jsPlugins = selectJsPlugins(["github", "sonarjs"]);

export default defineConfig({
  extends: [core, antiSlop, jsPlugins],
  ignorePatterns: core.ignorePatterns,
  jsPlugins: jsPlugins.jsPlugins,
  rules: {
    "sonarjs/no-empty-test-file": "off",
  },
  overrides: [
    {
      files: ["**/*.{test,spec,cy}.{js,mjs,cjs,jsx,vue,ts,mts,cts,tsx}"],
      rules: {
        "sonarjs/no-empty-test-file": "error",
      },
    },
  ],
  settings: jsPluginSettings,
});
