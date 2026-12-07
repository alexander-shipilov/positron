import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { SetLike } from "./set-like";

describe("interface SetLike<K>", () => {
  it("should be compatible with `Set<K>`, `ReadonlySet<K>`, `Map<K>` and \
      `ReadonlyMap<K>`", () => {
    type K = string;

    expectTypeOf<Set<K>>().toExtend<SetLike<K>>();
    expectTypeOf<ReadonlySet<K>>().toExtend<SetLike<K>>();
    expectTypeOf<Map<K, unknown>>().toExtend<SetLike<K>>();
    expectTypeOf<ReadonlyMap<K, unknown>>().toExtend<SetLike<K>>();
  });
});
