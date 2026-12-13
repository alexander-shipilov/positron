import core from "./eslint.config.core.mjs";
import perfectionist from "./eslint.config.perfectionist.mjs";
import prettier from "./eslint.config.prettier.mjs";

export default [
  ...core, //
  ...prettier,
  ...perfectionist,
];
