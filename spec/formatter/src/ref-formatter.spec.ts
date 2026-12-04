import { beforeEach, describe, expect, it } from "@jest/globals";

import type { Identifier } from "@positron/identifier";
import type {
  Call,
  Constant,
  Func,
  Indexer,
  Interface,
  Namespace,
  New,
  Type,
  Variable,
} from "@positron/spec-model";
import { ENTITY_KIND, QUANTIFY } from "@positron/spec-model";

import {
  createCallable,
  createMethod,
  createParam,
  createProp,
  createTyped,
  createTypeParam,
  INTERFACE,
  PACKAGE,
  REFERENCE,
} from "./__fixtures__/spec.fixtures";
import { RefFormatter } from "./ref-formatter";

describe(`class ${RefFormatter.name}`, () => {
  describe(".format(entity)", () => {
    let formatter: RefFormatter;

    beforeEach(() => {
      formatter = new RefFormatter();
    });

    it("should return `<key>` if `entity` is `Package`", () => {
      expect(formatter.format(PACKAGE)).toBe("@positron/spec");
    });

    it("should return `<key>` if `entity` is `Namespace`", () => {
      const entity: Namespace = {
        category: REFERENCE,
        key: "Core" as Identifier,
        kind: ENTITY_KIND.Namespace,
        parent: PACKAGE,
        quantify: QUANTIFY.One,
      };

      expect(formatter.format(entity)).toBe("Core");
    });

    it("should return `<key>` if `entity` is `Constant`", () => {
      const entity: Constant = {
        category: REFERENCE,
        key: "VERSION" as Identifier,
        kind: ENTITY_KIND.Constant,
        parent: PACKAGE,
        quantify: QUANTIFY.One,
      };

      expect(formatter.format(entity)).toBe("VERSION");
    });

    it("should return `<key>` if `entity` is `Variable`", () => {
      const entity: Variable = {
        category: REFERENCE,
        key: "myConst" as Identifier,
        kind: ENTITY_KIND.Variable,
        parent: PACKAGE,
        quantify: QUANTIFY.One,
      };

      expect(formatter.format(entity)).toBe("myConst");
    });

    it("should return `<key>` without quantifiers if `entity` is \
        `Param`", () => {
      expect(formatter.format(createParam("rest", QUANTIFY.ZeroMore))).toBe(
        "rest",
      );
    });

    it("should return `<key>` without quantifiers if `entity` is \
        `TypeParam`", () => {
      expect(formatter.format(createTypeParam("T", QUANTIFY.ZeroOne))).toBe(
        "T",
      );
    });

    it("should return `<key>` without type parameters if `entity` is \
        `Type`", () => {
      const entity: Type = {
        category: createTyped([createTypeParam("T")]),
        key: "Result" as Identifier,
        kind: ENTITY_KIND.Type,
        parent: PACKAGE,
        quantify: QUANTIFY.One,
      };

      expect(formatter.format(entity)).toBe("Result");
    });

    it("should return `<key>` without type parameters if `entity` is \
        `Interface`", () => {
      const entity: Interface = {
        ...INTERFACE,
        category: createTyped([createTypeParam("T")]),
        key: "Dictionary" as Identifier,
      };

      expect(formatter.format(entity)).toBe("Dictionary");
    });

    it("should return `<key>()` if `entity` is `Func`", () => {
      const entity: Func = {
        category: createCallable([createParam("x")], [createTypeParam("T")]),
        key: "create" as Identifier,
        kind: ENTITY_KIND.Function,
        parent: PACKAGE,
        quantify: QUANTIFY.One,
      };

      expect(formatter.format(entity)).toBe("create()");
    });

    it("should return `()` if `entity` is `Call`", () => {
      const entity: Call = {
        category: createCallable([createParam("x")], [createTypeParam("T")]),
        key: null,
        kind: ENTITY_KIND.Call,
        parent: INTERFACE,
        quantify: QUANTIFY.One,
      };

      expect(formatter.format(entity)).toBe("()");
    });

    it("should return `new()` if `entity` is `New`", () => {
      const entity: New = {
        category: createCallable([createParam("x")], [createTypeParam("T")]),
        key: null,
        kind: ENTITY_KIND.New,
        parent: INTERFACE,
        quantify: QUANTIFY.One,
      };

      expect(formatter.format(entity)).toBe("new()");
    });

    it("should return `[...<key>]` if `entity` is `Indexer`", () => {
      const entity: Indexer = {
        category: REFERENCE,
        key: "key" as Identifier,
        kind: ENTITY_KIND.Indexer,
        parent: INTERFACE,
        quantify: QUANTIFY.ZeroMore,
      };

      expect(formatter.format(entity)).toBe("[...key]");
    });

    it("should return `<key>` if `entity` is identifier `Property`", () => {
      expect(formatter.format(createProp("opt", QUANTIFY.ZeroOne))).toBe("opt");
    });

    it("should return `[<number>]` if `entity` is numeric `Property`", () => {
      expect(formatter.format(createProp(0, QUANTIFY.One))).toBe("[0]");
    });

    it('should return `["<string>"]` if `entity` is non-identifier string \
        `Property`', () => {
      expect(formatter.format(createProp("non-id", QUANTIFY.One))).toBe(
        '["non-id"]',
      );
    });

    it("should return `[Symbol(...)]` if `entity` is symbol `Property`", () => {
      const sym = Symbol("custom");

      expect(formatter.format(createProp(sym, QUANTIFY.One))).toBe(
        "[Symbol(custom)]",
      );
    });

    it("should return `<key>()` if `entity` is identifier `Method`", () => {
      expect(formatter.format(createMethod("opt", QUANTIFY.ZeroOne))).toBe(
        "opt()",
      );
    });

    it("should return `[<number>]()` if `entity` is numeric `Method`", () => {
      expect(formatter.format(createMethod(0, QUANTIFY.One))).toBe("[0]()");
    });

    it('should return `["<string>"]()` if `entity` is non-identifier string \
        `Method`', () => {
      expect(formatter.format(createMethod("non-id", QUANTIFY.One))).toBe(
        '["non-id"]()',
      );
    });

    it("should return `[Symbol(...)]()` if `entity` is symbol `Method`", () => {
      const sym = Symbol("myMethod");

      expect(formatter.format(createMethod(sym, QUANTIFY.One))).toBe(
        "[Symbol(myMethod)]()",
      );
    });
  });
});
