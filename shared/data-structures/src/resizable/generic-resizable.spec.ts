import { describe, expect, it } from "@jest/globals";

import { GenericResizable } from "./generic-resizable";

describe(`class ${GenericResizable.name}<TSize>`, () => {
  it("should expose public `.resize(nextSize)` returning the validated \
      size", () => {
    const resizable = new GenericResizable<number>({
      maxSize: 16,
      size: 4,
      comparator: (v1, v2) => v1 >= v2,
      isValid: (value) => value >= 0,
    });

    expect(resizable.resize(12)).toBe(12);
    expect(resizable.size).toBe(12);

    expect(resizable.resize(2)).toBe(2);
    expect(resizable.size).toBe(2);

    expect(() => resizable.resize(17)).toThrow(RangeError);
    expect(resizable.size).toBe(2);
  });
});
