import { describe, expect, it, jest } from "@jest/globals";

import { toErrorLike } from "./to-error-like";

describe(`function ${toErrorLike.name}(message, ...args)`, () => {
  it("should return `message` directly when a string, `Error`, or `undefined` \
      is passed", () => {
    const err = new Error("boom");

    expect(toErrorLike(undefined)).toBeUndefined();
    expect(toErrorLike("failed")).toBe("failed");
    expect(toErrorLike(err)).toBe(err);
  });

  it("should invoke `message` with `...args` when a factory function is \
      passed", () => {
    const fn = jest.fn((a: number, b: string) => `${b}: ${String(a)}`);

    expect(toErrorLike(fn, 42, "code")).toBe("code: 42");
    expect(fn).toHaveBeenCalledWith(42, "code");
  });
});
