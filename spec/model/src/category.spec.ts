import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Callable } from "./categories/callable/callable";
import type { CallableOverloads } from "./categories/callable/callable-overloads";
import type { Reference } from "./categories/reference/reference";
import type { Typed } from "./categories/typed/typed";
import type { Category } from "./category";

describe("type Category", () => {
  it("should include `Callable`, `CallableOverloads`, `Reference`, and \
      `Typed`", () => {
    expectTypeOf<Callable>().toExtend<Category>();
    expectTypeOf<CallableOverloads>().toExtend<Category>();
    expectTypeOf<Reference>().toExtend<Category>();
    expectTypeOf<Reference<number>>().toExtend<Category>();
    expectTypeOf<Typed>().toExtend<Category>();
  });

  it("should ensure distinct category branches do not extend each other", () => {
    expectTypeOf<Callable>().not.toExtend<Reference>();
    expectTypeOf<Callable>().not.toExtend<Typed>();
    expectTypeOf<Reference>().not.toExtend<Callable>();
    expectTypeOf<Reference>().not.toExtend<Typed>();
    expectTypeOf<Typed>().not.toExtend<Callable>();
    expectTypeOf<Typed>().not.toExtend<Reference>();
  });
});
