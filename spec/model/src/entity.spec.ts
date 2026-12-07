import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Call } from "./entities/call/call";
import type { Constant } from "./entities/constant/constant";
import type { Func } from "./entities/func/func";
import type { Indexer } from "./entities/indexer/indexer";
import type { Interface } from "./entities/interface/interface";
import type { Method } from "./entities/method/method";
import type { Namespace } from "./entities/namespace/namespace";
import type { New } from "./entities/new/new";
import type { Package } from "./entities/package/package";
import type { Param } from "./entities/param/param";
import type { Property } from "./entities/property/property";
import type { TypeParam } from "./entities/type-param/type-param";
import type { Type } from "./entities/type/type";
import type { Variable } from "./entities/variable/variable";
import type { Entity } from "./entity";

describe("type Entity", () => {
  it("should include all specification AST entity interfaces", () => {
    expectTypeOf<Call>().toExtend<Entity>();
    expectTypeOf<Constant>().toExtend<Entity>();
    expectTypeOf<Func>().toExtend<Entity>();
    expectTypeOf<Indexer>().toExtend<Entity>();
    expectTypeOf<Interface>().toExtend<Entity>();
    expectTypeOf<Method>().toExtend<Entity>();
    expectTypeOf<Namespace>().toExtend<Entity>();
    expectTypeOf<New>().toExtend<Entity>();
    expectTypeOf<Package>().toExtend<Entity>();
    expectTypeOf<Param>().toExtend<Entity>();
    expectTypeOf<Property>().toExtend<Entity>();
    expectTypeOf<Type>().toExtend<Entity>();
    expectTypeOf<TypeParam>().toExtend<Entity>();
    expectTypeOf<Variable>().toExtend<Entity>();
  });

  it("should ensure distinct entity kinds do not extend each other", () => {
    expectTypeOf<Constant>().not.toExtend<Variable>();
    expectTypeOf<Variable>().not.toExtend<Constant>();
    expectTypeOf<Interface>().not.toExtend<Namespace>();
    expectTypeOf<Namespace>().not.toExtend<Interface>();
    expectTypeOf<Call>().not.toExtend<New>();
    expectTypeOf<New>().not.toExtend<Call>();
    expectTypeOf<Method>().not.toExtend<Property>();
    expectTypeOf<Property>().not.toExtend<Method>();
  });
});
