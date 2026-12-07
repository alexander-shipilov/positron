import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { EntityParent } from "./entity-parent";
import type { Func } from "./func/func";
import type { Indexer } from "./indexer/indexer";
import type { Interface } from "./interface/interface";
import type { Method } from "./method/method";
import type { Namespace } from "./namespace/namespace";
import type { Package } from "./package/package";
import type { Param } from "./param/param";
import type { Property } from "./property/property";
import type { TypeParam } from "./type-param/type-param";
import type { Type } from "./type/type";
import type { Variable } from "./variable/variable";

describe("type EntityParent", () => {
  it("should allow `null`, `GlobalParent`, and `MemberParent`", () => {
    expectTypeOf<null>().toExtend<EntityParent>();
    expectTypeOf<Package>().toExtend<EntityParent>();
    expectTypeOf<Namespace>().toExtend<EntityParent>();
    expectTypeOf<Interface>().toExtend<EntityParent>();
    expectTypeOf<Func>().toExtend<EntityParent>();
    expectTypeOf<Method>().toExtend<EntityParent>();
    expectTypeOf<Property>().toExtend<EntityParent>();
    expectTypeOf<Indexer>().toExtend<EntityParent>();
    expectTypeOf<Variable>().toExtend<EntityParent>();
  });

  it("should exclude leaf entities such as `Type`, `Param`, and \
      `TypeParam`", () => {
    expectTypeOf<Type>().not.toExtend<EntityParent>();
    expectTypeOf<Param>().not.toExtend<EntityParent>();
    expectTypeOf<TypeParam>().not.toExtend<EntityParent>();
  });
});
