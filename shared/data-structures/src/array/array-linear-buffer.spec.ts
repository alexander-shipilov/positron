import { describe } from "@jest/globals";

import { testLinearBuffer } from "../buffer/test-linear-buffer";
import { growth } from "../growth/growth";
import { linear } from "../growth/linear";

import { ArrayLinearBuffer } from "./array-linear-buffer";

describe(`class ${ArrayLinearBuffer.name}<TValue>`, () => {
  testLinearBuffer<number>(
    () =>
      new ArrayLinearBuffer<number>({
        growthStrategy: growth(linear(2)),
        size: 2,
      }),
    (count) => Array.from({ length: count }, (_, index) => index),
  );
});
