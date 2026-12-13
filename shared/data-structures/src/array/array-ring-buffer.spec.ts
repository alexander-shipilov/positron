import { describe } from "@jest/globals";

import { testRingBuffer } from "../buffer/test-ring-buffer";
import { growth } from "../growth/growth";
import { linear } from "../growth/linear";

import { ArrayRingBuffer } from "./array-ring-buffer";

describe(`class ${ArrayRingBuffer.name}<TValue>`, () => {
  testRingBuffer<number>(
    () =>
      new ArrayRingBuffer<number>({
        growthStrategy: growth(linear(2)),
        size: 2,
      }),
    (count) => Array.from({ length: count }, (_, index) => index),
  );
});
