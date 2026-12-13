import { createRequire } from "node:module";
import { createDefaultPreset } from "ts-jest";

const require = createRequire(import.meta.url);

/** @import { Config } from "jest" */

/**
 * @type {Config}
 */
const config = {
  ...createDefaultPreset({ tsconfig: { ignoreDeprecations: "6.0" } }),
  testMatch: ["<rootDir>/src/**/*.{spec,test}.ts"],
  testRunner: require.resolve("./jest.runner.cjs"),
};

export default config;
