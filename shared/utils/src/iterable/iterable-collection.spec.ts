import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { IterableCollection } from "./iterable-collection";

describe("interface IterableCollection<TKey, TValue>", () => {
  it("should match `Map<TKey, TValue>` and `ReadonlyMap<TKey, TValue>`", () => {
    expectTypeOf<Map<string, number>>().toExtend<
      IterableCollection<string, number>
    >();
    expectTypeOf<ReadonlyMap<string, number>>().toExtend<
      IterableCollection<string, number>
    >();
  });
});
