import { describe, expect, it } from "@jest/globals";

import { sequence } from "./sequence";

describe(`function ${sequence.name}(initial, generator)`, () => {
  it("should advance statefully from `initial` using `generator`", () => {
    const powersOfTwo = sequence(16, (current) => current * 2);

    expect(powersOfTwo()).toBe(32);
    expect(powersOfTwo()).toBe(64);
    expect(powersOfTwo()).toBe(128);
  });
});
