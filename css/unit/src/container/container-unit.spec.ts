import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { ContainerUnit } from "./container-unit";

type ExpectedContainerUnit = "cqb" | "cqh" | "cqi" | "cqmax" | "cqmin" | "cqw";

describe("type ContainerUnit", () => {
  it("should contain all currently supported CSS container percentage units", () => {
    expectTypeOf<ContainerUnit>().toEqualTypeOf<ExpectedContainerUnit>();
  });
});
