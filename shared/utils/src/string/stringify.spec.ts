import { describe, expect, it } from "@jest/globals";

import { stringify } from "./stringify";

describe(`function ${stringify.name}(value)`, () => {
  it("should return `value` if `value` is already a `string`", () => {
    expect(stringify("")).toBe("");
    expect(stringify("foo")).toBe("foo");
  });

  it("should convert `StringLike` primitives to `string`", () => {
    expect(stringify(null)).toBe("null");
    expect(stringify(undefined)).toBe("undefined");
    expect(stringify(false)).toBe("false");
    expect(stringify(true)).toBe("true");
    expect(stringify(0)).toBe("0");
    expect(stringify(-0)).toBe("0");
    expect(stringify(42n)).toBe("42");
  });
});
