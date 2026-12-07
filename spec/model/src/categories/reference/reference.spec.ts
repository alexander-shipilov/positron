import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Reference } from "./reference";

describe("type Reference<TValue?>", () => {
  it("should omit `value` when `TValue` is omitted", () => {
    expectTypeOf<Reference>().toEqualTypeOf<{ kind: "reference" }>();
  });

  it("should include `value: TValue` when `TValue` is specified", () => {
    expectTypeOf<Reference<string>>().branded.toEqualTypeOf<{
      kind: "reference";
      value: string;
    }>();
  });
});
