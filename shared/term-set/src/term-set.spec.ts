import { describe, expect, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Nullish } from "@positron/utils";

import { TermSet } from "./term-set";

describe(`class ${TermSet.name}`, () => {
  describe("new(terms)", () => {
    it("should create an instance which contains the given `terms` in \
        alphabetical order", () => {
      expect([...new TermSet(["foo", "bar"])]).toEqual(["bar", "foo"]);
      expect([...new TermSet(new Set(["bar", "foo"]))]).toEqual(["bar", "foo"]);
    });

    it("should throw `TypeError` if `terms` contain empty strings, or strings \
        that begins or ends with whitespace characters", () => {
      expect(() => new TermSet([""])).toThrow(TypeError);
      expect(() => new TermSet([" foo"])).toThrow(TypeError);
      expect(() => new TermSet(["foo "])).toThrow(TypeError);
      expect(() => new TermSet([" foo "])).toThrow(TypeError);
    });
  });

  describe(".size", () => {
    it("should return the number of deduplicated items passed to the \
        constructor", () => {
      expect(new TermSet(["foo", "bar"]).size).toBe(2);
    });
  });

  describe(".has(value)", () => {
    it("should return `true` if `value` is present among set terms", () => {
      const frequency = new TermSet(["hz", "khz"]);

      expect(frequency.has("hz")).toBe(true);
      expect(frequency.has("khz")).toBe(true);
    });

    it("should return `false` if `value` is not present among set terms", () => {
      const frequency = new TermSet(["hz", "khz"]);

      expect(frequency.has("Hz")).toBe(false);
      expect(frequency.has("kHz")).toBe(false);
      expect(frequency.has("foo")).toBe(false);
      expect(frequency.has("")).toBe(false);
    });

    it("should narrow `value` type to `TItem`", () => {
      const frequency = new TermSet(["hz", "khz"]);
      const candidate: string = "hz";

      if (frequency.has(candidate)) {
        expectTypeOf(candidate).toEqualTypeOf<"hz" | "khz">();
      } else {
        expectTypeOf(candidate).toEqualTypeOf<string>();
      }
    });
  });

  describe(".matches(value)", () => {
    it("should return `true` if set contains the `value` converted to \
        lowercase", () => {
      const frequency = new TermSet(["hz", "khz"]);

      expect(frequency.matches("hz")).toBe(true);
      expect(frequency.matches("Hz")).toBe(true);
      expect(frequency.matches("hZ")).toBe(true);
      expect(frequency.matches("kHz")).toBe(true);
    });

    it("should return `false` if set does not contain the `value` converted \
        to lowercase", () => {
      const frequency = new TermSet(["hz", "khz"]);

      expect(frequency.matches("hz1")).toBe(false);
      expect(frequency.matches("foo")).toBe(false);
      expect(frequency.matches("")).toBe(false);
    });
  });

  describe(".resolve(value)", () => {
    it("should return a unit if set contains the `value` converted to \
        lowercase", () => {
      const frequency = new TermSet(["hz", "khz"]);

      expect(frequency.resolve("Hz")).toBe("hz");
      expect(frequency.resolve("hZ")).toBe("hz");
      expect(frequency.resolve("kHz")).toBe("khz");
    });

    it("should return `null` if set does not contain the `value` converted to \
        lowercase", () => {
      const frequency = new TermSet(["hz", "khz"]);

      expect(frequency.resolve("hz1")).toBeNull();
      expect(frequency.resolve("foo")).toBeNull();
      expect(frequency.resolve("")).toBeNull();
    });

    it("should return `Nullish<TItem>` type", () => {
      const frequency = new TermSet(["hz", "khz"]);

      expectTypeOf(frequency.resolve("Hz")).toEqualTypeOf<
        Nullish<"hz" | "khz">
      >();
    });
  });
});
