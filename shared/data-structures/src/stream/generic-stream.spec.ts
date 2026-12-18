import { describe } from "@jest/globals";

import type { Nullish } from "@positron/utils";
import { isNull } from "@positron/utils";

import { createNext } from "./__fixtures__/stream.fixtures";
import { GenericStream } from "./generic-stream";
import { testStream } from "./test-stream";

function isZero(value: number): value is 0 {
  return value === 0;
}

describe("class GenericStream<TItem, TEnd>", () => {
  testStream<Nullish<number>, null>(
    (items, end) => new GenericStream(createNext(items, end), isNull),
    (count) => Array.from({ length: count }, (_, index) => index),
    null,
  );

  testStream<number, 0>(
    (items, end) => new GenericStream(createNext(items, end), isZero),
    (count) => Array.from({ length: count }, (_, index) => index + 1),
    0,
  );
});
