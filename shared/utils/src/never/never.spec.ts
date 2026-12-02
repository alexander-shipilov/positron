import { describe } from "@jest/globals";

import { testNeverLike } from "../__tests__/test-never-like";

import { never, NEVER_MESSAGE } from "./never";
import { NeverException } from "./never-exception";

describe(`function ${never.name}(message?)`, () => {
  testNeverLike(never, NeverException, NEVER_MESSAGE);
});
