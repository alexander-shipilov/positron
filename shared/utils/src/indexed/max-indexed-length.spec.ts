import { describe, expect, it } from "@jest/globals";

import { MAX_INDEXED_LENGTH } from "./max-indexed-length";

describe("constant MAX_INDEXED_LENGTH", () => {
  it("should be `Number.MAX_SAFE_INTEGER`", () => {
    expect(MAX_INDEXED_LENGTH).toBe(Number.MAX_SAFE_INTEGER);
  });
});
