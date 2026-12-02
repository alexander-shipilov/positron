import { describe, expect, it } from "@jest/globals";

import { toTerm } from "./to-term";

describe(`function ${toTerm.name}(value)`, () => {
  it("should return `value` if it is a non-empty string \
      that does not begin or end with whitespace characters", () => {
    expect(toTerm("foo")).toBe("foo");
  });

  it("should throw `TypeError` if `value` is an empty string, or a string \
      that begins or ends with whitespace characters", () => {
    expect(() => toTerm("")).toThrow(TypeError);
    expect(() => toTerm(" foo")).toThrow(TypeError);
    expect(() => toTerm("foo ")).toThrow(TypeError);
  });
});
