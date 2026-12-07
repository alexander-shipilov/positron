import { describe, expect, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { EntityKind } from "./entity-kind";
import { ENTITY_KIND } from "./entity-kind";

describe("constant ENTITY_KIND", () => {
  it("should contain all literals described by `EntityKind`", () => {
    type Value = (typeof ENTITY_KIND)[keyof typeof ENTITY_KIND];

    expectTypeOf<Value>().toEqualTypeOf<EntityKind>();
    expect(ENTITY_KIND.Call).toBe("call");
    expect(ENTITY_KIND.Constant).toBe("constant");
    expect(ENTITY_KIND.Function).toBe("function");
    expect(ENTITY_KIND.Indexer).toBe("indexer");
    expect(ENTITY_KIND.Interface).toBe("interface");
    expect(ENTITY_KIND.Method).toBe("method");
    expect(ENTITY_KIND.Namespace).toBe("namespace");
    expect(ENTITY_KIND.New).toBe("new");
    expect(ENTITY_KIND.Package).toBe("package");
    expect(ENTITY_KIND.Param).toBe("param");
    expect(ENTITY_KIND.Property).toBe("property");
    expect(ENTITY_KIND.Type).toBe("type");
    expect(ENTITY_KIND.TypeParam).toBe("typeParam");
    expect(ENTITY_KIND.Variable).toBe("variable");
  });
});
