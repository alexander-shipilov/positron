import { describe, expect, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { CategoryKind } from "./category-kind";
import { CATEGORY_KIND } from "./category-kind";

describe("constant CATEGORY_KIND", () => {
  it("should contain all literals described by `CategoryKind`", () => {
    type Value = (typeof CATEGORY_KIND)[keyof typeof CATEGORY_KIND];

    expectTypeOf<Value>().toEqualTypeOf<CategoryKind>();
    expect(CATEGORY_KIND.Callable).toBe("callable");
    expect(CATEGORY_KIND.Reference).toBe("reference");
    expect(CATEGORY_KIND.Typed).toBe("typed");
  });
});
