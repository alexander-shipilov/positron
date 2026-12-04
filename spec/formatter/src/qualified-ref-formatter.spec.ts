import { beforeEach, describe, expect, it } from "@jest/globals";

import type { Identifier } from "@positron/identifier";
import type {
  Call,
  Func,
  Indexer,
  New,
  Type,
  Variable,
} from "@positron/spec-model";
import { ACCESS_QUANTIFY, ENTITY_KIND, QUANTIFY } from "@positron/spec-model";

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
import { QualifiedRefFormatter } from "./qualified-ref-formatter";

describe(`class ${QualifiedRefFormatter.name}`, () => {
  describe(".format(entity)", () => {
    let formatter: QualifiedRefFormatter;

    beforeEach(() => {
      formatter = new QualifiedRefFormatter();
    });

    it("should return `<pkg>` if `entity` is `Package`", () => {
      expect(formatter.format(PACKAGE)).toBe("@positron/spec");
    });

    it("should return `<pkg>#<key>` if `entity` is `Variable`", () => {
      const entity: Variable = {
        category: REFERENCE,
        key: "myConst" as Identifier,
        kind: ENTITY_KIND.Variable,
        parent: PACKAGE,
        quantify: ACCESS_QUANTIFY.ReadOnly,
      };

      expect(formatter.format(entity)).toBe("@positron/spec#myConst");
    });

    it("should return `<key>` if `entity` is parentless `Param`", () => {
      expect(formatter.format(createParam("rest", QUANTIFY.ZeroMore))).toBe(
        "rest",
      );
    });

    it("should return `<key>` if `entity` is parentless `TypeParam`", () => {
      expect(formatter.format(createTypeParam("T", QUANTIFY.ZeroOne))).toBe(
        "T",
      );
    });

    it("should return `<pkg>#<key>` if `entity` is `Type`", () => {
      const entity: Type = {
        category: createTyped([createTypeParam("T")]),
        key: "Result" as Identifier,
        kind: ENTITY_KIND.Type,
        parent: PACKAGE,
        quantify: QUANTIFY.One,
      };

      expect(formatter.format(entity)).toBe("@positron/spec#Result");
    });

    it("should return `<pkg>#<key>` if `entity` is `Interface`", () => {
      expect(formatter.format(INTERFACE)).toBe("@positron/spec#MyInterface");
    });

    it("should return `<pkg>#<key>()` if `entity` is `Func`", () => {
      const entity: Func = {
        category: createCallable([createParam("x")], [createTypeParam("T")]),
        key: "create" as Identifier,
        kind: ENTITY_KIND.Function,
        parent: PACKAGE,
        quantify: QUANTIFY.One,
      };

      expect(formatter.format(entity)).toBe("@positron/spec#create()");
    });

    it("should return `<pkg>#<Parent>()` if `entity` is `Call`", () => {
      const entity: Call = {
        category: createCallable([createParam("x")], [createTypeParam("T")]),
        key: null,
        kind: ENTITY_KIND.Call,
        parent: INTERFACE,
        quantify: QUANTIFY.One,
      };

      expect(formatter.format(entity)).toBe("@positron/spec#MyInterface()");
    });

    it("should return `new <pkg>#<Parent>()` if `entity` is `New`", () => {
      const entity: New = {
        category: createCallable([createParam("x")], [createTypeParam("T")]),
        key: null,
        kind: ENTITY_KIND.New,
        parent: INTERFACE,
        quantify: QUANTIFY.One,
      };

      expect(formatter.format(entity)).toBe("new @positron/spec#MyInterface()");
    });

    it("should return `<pkg>#<Parent>[...<key>]` if `entity` is \
        `Indexer`", () => {
      const entity: Indexer = {
        category: REFERENCE,
        key: "key" as Identifier,
        kind: ENTITY_KIND.Indexer,
        parent: INTERFACE,
        quantify: QUANTIFY.ZeroMore,
      };

      expect(formatter.format(entity)).toBe(
        "@positron/spec#MyInterface[...key]",
      );
    });

    it("should return `<pkg>#<Parent>.<key>` if `entity` is identifier \
        `Property`", () => {
      expect(
        formatter.format(createProp("opt", ACCESS_QUANTIFY.ReadWrite)),
      ).toBe("@positron/spec#MyInterface.opt");
    });

    it("should return `<pkg>#<Parent>[<number>]` if `entity` is numeric \
        `Property`", () => {
      expect(formatter.format(createProp(0, ACCESS_QUANTIFY.ReadOnly))).toBe(
        "@positron/spec#MyInterface[0]",
      );
    });

    it('should return `<pkg>#<Parent>["<string>"]` if `entity` is \
        non-identifier string `Property`', () => {
      expect(
        formatter.format(createProp("non-id", ACCESS_QUANTIFY.ReadOnly)),
      ).toBe('@positron/spec#MyInterface["non-id"]');
    });

    it("should return `<pkg>#<Parent>[Symbol(...)]` if `entity` is symbol \
        `Property`", () => {
      const sym = Symbol("custom");

      expect(formatter.format(createProp(sym, ACCESS_QUANTIFY.ReadOnly))).toBe(
        "@positron/spec#MyInterface[Symbol(custom)]",
      );
    });

    it("should return `<pkg>#<Parent>.<key>()` if `entity` is identifier \
        `Method`", () => {
      expect(
        formatter.format(createMethod("opt", ACCESS_QUANTIFY.ReadWrite)),
      ).toBe("@positron/spec#MyInterface.opt()");
    });

    it("should return `<pkg>#<Parent>[<number>]()` if `entity` is numeric \
        `Method`", () => {
      expect(formatter.format(createMethod(0, ACCESS_QUANTIFY.ReadOnly))).toBe(
        "@positron/spec#MyInterface[0]()",
      );
    });

    it('should return `<pkg>#<Parent>["<string>"]()` if `entity` is \
        non-identifier string `Method`', () => {
      expect(
        formatter.format(createMethod("non-id", ACCESS_QUANTIFY.ReadOnly)),
      ).toBe('@positron/spec#MyInterface["non-id"]()');
    });

    it("should return `<pkg>#<Parent>[Symbol(...)]()` if `entity` is symbol \
        `Method`", () => {
      const sym = Symbol("myMethod");

      expect(
        formatter.format(createMethod(sym, ACCESS_QUANTIFY.ReadOnly)),
      ).toBe("@positron/spec#MyInterface[Symbol(myMethod)]()");
    });
  });
});
