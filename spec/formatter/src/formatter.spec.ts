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
import { Formatter } from "./formatter";

describe(`class ${Formatter.name}`, () => {
  describe(".format(entity)", () => {
    let formatter: Formatter;

    beforeEach(() => {
      formatter = new Formatter();
    });

    it("should return `package <key>` if `entity` is `Package`", () => {
      expect(formatter.format(PACKAGE)).toBe("package @positron/spec");
    });

    it("should return `namespace <key>` if `entity` is `Namespace`", () => {
      const entity: Namespace = {
        category: REFERENCE,
        key: "Core" as Identifier,
        kind: ENTITY_KIND.Namespace,
        parent: PACKAGE,
        quantify: QUANTIFY.One,
      };

      expect(formatter.format(entity)).toBe("namespace Core");
    });

    it("should return `constant <key>` if `entity` is `Constant`", () => {
      const entity: Constant = {
        category: REFERENCE,
        key: "VERSION" as Identifier,
        kind: ENTITY_KIND.Constant,
        parent: PACKAGE,
        quantify: QUANTIFY.One,
      };

      expect(formatter.format(entity)).toBe("constant VERSION");
    });

    it("should return `variable <key>` if `entity` is `Variable`", () => {
      const variable: Variable = {
        category: REFERENCE,
        key: "myConst" as Identifier,
        kind: ENTITY_KIND.Variable,
        parent: PACKAGE,
        quantify: QUANTIFY.One,
      };

      expect(formatter.format(variable)).toBe("variable myConst");
    });

    it("should return `param <key>` if `entity` is required `Param`", () => {
      expect(formatter.format(createParam("a", QUANTIFY.One))).toBe("param a");
    });

    it("should return `param <key>?` if `entity` is optional `Param`", () => {
      expect(formatter.format(createParam("b", QUANTIFY.ZeroOne))).toBe(
        "param b?",
      );
    });

    it("should return `param ...<key>` if `entity` is rest `Param`", () => {
      expect(formatter.format(createParam("rest", QUANTIFY.ZeroMore))).toBe(
        "param ...rest",
      );
    });

    it("should return `type param <key>` if `entity` is required \
        `TypeParam`", () => {
      expect(formatter.format(createTypeParam("T", QUANTIFY.One))).toBe(
        "type param T",
      );
    });

    it("should return `type param <key>?` if `entity` is optional \
        `TypeParam`", () => {
      expect(formatter.format(createTypeParam("U", QUANTIFY.ZeroOne))).toBe(
        "type param U?",
      );
    });

    it("should return `type <key>` if `entity` is `Type` without type \
        parameters", () => {
      const entity: Type = {
        category: createTyped(),
        key: "UserId" as Identifier,
        kind: ENTITY_KIND.Type,
        parent: PACKAGE,
        quantify: QUANTIFY.One,
      };

      expect(formatter.format(entity)).toBe("type UserId");
    });

    it("should return `type <key><TParams>` if `entity` is `Type` with type \
        parameters", () => {
      const entity: Type = {
        category: createTyped([
          createTypeParam("T", QUANTIFY.One),
          createTypeParam("U", QUANTIFY.ZeroOne),
        ]),
        key: "Result" as Identifier,
        kind: ENTITY_KIND.Type,
        parent: PACKAGE,
        quantify: QUANTIFY.One,
      };

      expect(formatter.format(entity)).toBe("type Result<T, U?>");
    });

    it("should return `interface <key>` if `entity` is `Interface` without \
        type parameters", () => {
      expect(formatter.format(INTERFACE)).toBe("interface MyInterface");
    });

    it("should return `interface <key><TParams>` if `entity` is `Interface` \
        with type parameters", () => {
      const entity: Interface = {
        ...INTERFACE,
        category: createTyped([
          createTypeParam("TKey"),
          createTypeParam("TValue", QUANTIFY.ZeroOne),
        ]),
        key: "Dictionary" as Identifier,
      };

      expect(formatter.format(entity)).toBe(
        "interface Dictionary<TKey, TValue?>",
      );
    });

    it("should return `function <key>(<params>)` if `entity` is `Func` \
        without type parameters", () => {
      const entity: Func = {
        category: createCallable([
          createParam("req", QUANTIFY.One),
          createParam("opt", QUANTIFY.ZeroOne),
          createParam("rest", QUANTIFY.ZeroMore),
        ]),
        key: "run" as Identifier,
        kind: ENTITY_KIND.Function,
        parent: PACKAGE,
        quantify: QUANTIFY.One,
      };

      expect(formatter.format(entity)).toBe("function run(req, opt?, ...rest)");
    });

    it("should return `function <TParams><key>(<params>)` if `entity` is \
        `Func` with type parameters", () => {
      const entity: Func = {
        category: createCallable(
          [],
          [createTypeParam("T"), createTypeParam("K", QUANTIFY.ZeroOne)],
        ),
        key: "create" as Identifier,
        kind: ENTITY_KIND.Function,
        parent: PACKAGE,
        quantify: QUANTIFY.One,
      };

      expect(formatter.format(entity)).toBe("function <T, K?>create()");
    });

    it("should return `: <TParams>?(<params>)` if `entity` is `Call`", () => {
      const entity: Call = {
        category: createCallable([createParam("x")], [createTypeParam("T")]),
        key: null,
        kind: ENTITY_KIND.Call,
        parent: INTERFACE,
        quantify: QUANTIFY.One,
      };

      expect(formatter.format(entity)).toBe(": <T>(x)");
    });

    it("should return `: new <TParams>?(<params>)` if `entity` is \
        `New`", () => {
      const entity: New = {
        category: createCallable(
          [createParam("cfg", QUANTIFY.ZeroOne)],
          [createTypeParam("T")],
        ),
        key: null,
        kind: ENTITY_KIND.New,
        parent: INTERFACE,
        quantify: QUANTIFY.One,
      };

      expect(formatter.format(entity)).toBe(": new <T>(cfg?)");
    });

    it("should return `: [...<key>]` if `entity` is `Indexer`", () => {
      const entity: Indexer = {
        category: REFERENCE,
        key: "key" as Identifier,
        kind: ENTITY_KIND.Indexer,
        parent: INTERFACE,
        quantify: QUANTIFY.ZeroMore,
      };

      expect(formatter.format(entity)).toBe(": [...key]");
    });

    it("should return `: <key>` if `entity` is required identifier \
        `Property`", () => {
      expect(formatter.format(createProp("req", QUANTIFY.One))).toBe(": req");
    });

    it("should return `: <key>?` if `entity` is optional identifier \
        `Property`", () => {
      expect(formatter.format(createProp("opt", QUANTIFY.ZeroOne))).toBe(
        ": opt?",
      );
    });

    it("should return `: [<number>]?` if `entity` is numeric \
        `Property`", () => {
      expect(formatter.format(createProp(0, QUANTIFY.One))).toBe(": [0]");
      expect(formatter.format(createProp(42, QUANTIFY.ZeroOne))).toBe(
        ": [42]?",
      );
    });

    it('should return `: ["<string>"]?` if `entity` is non-identifier \
        string `Property`', () => {
      expect(formatter.format(createProp("non-id", QUANTIFY.One))).toBe(
        ': ["non-id"]',
      );
      expect(formatter.format(createProp("with space", QUANTIFY.ZeroOne))).toBe(
        ': ["with space"]?',
      );
    });

    it("should return `: [Symbol(...)]?` if `entity` is symbol \
        `Property`", () => {
      const sym = Symbol("custom");

      expect(formatter.format(createProp(sym, QUANTIFY.One))).toBe(
        ": [Symbol(custom)]",
      );
      expect(
        formatter.format(createProp(Symbol.iterator, QUANTIFY.ZeroOne)),
      ).toBe(": [Symbol(Symbol.iterator)]?");
    });

    it("should return `: <TParams>?<key>?(<params>)` if `entity` is \
        identifier `Method`", () => {
      expect(formatter.format(createMethod("req", QUANTIFY.One))).toBe(
        ": <T>req(a, b?, ...c)",
      );
      expect(formatter.format(createMethod("opt", QUANTIFY.ZeroOne))).toBe(
        ": <T>opt?(a, b?, ...c)",
      );
      expect(formatter.format(createMethod("plain", QUANTIFY.One, []))).toBe(
        ": plain(a, b?, ...c)",
      );
    });

    it("should return `: <TParams>?[<number>](<params>)` if `entity` is \
        numeric `Method`", () => {
      expect(formatter.format(createMethod(0, QUANTIFY.One))).toBe(
        ": <T>[0](a, b?, ...c)",
      );
    });

    it('should return `: <TParams>?["<string>"](<params>)` if `entity` is \
        non-identifier string `Method`', () => {
      expect(formatter.format(createMethod("non-id", QUANTIFY.One))).toBe(
        ': <T>["non-id"](a, b?, ...c)',
      );
    });

    it("should return `: <TParams>?[Symbol(...)](<params>)` if `entity` is \
        symbol `Method`", () => {
      const sym = Symbol("myMethod");

      expect(formatter.format(createMethod(sym, QUANTIFY.One))).toBe(
        ": <T>[Symbol(myMethod)](a, b?, ...c)",
      );
    });
  });
});
