import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { TagFunction } from "./tag-function";

describe("type TagFunction<TValues>", () => {
  it("should match a template tag function accepting `TValues`", () => {
    type Fn = (parts: TemplateStringsArray, a: number, b: string) => string;

    expectTypeOf<Fn>().toExtend<TagFunction<[number, string]>>();
    expectTypeOf<Fn>().toExtend<TagFunction>();
  });

  it("should not match a function with incompatible return type", () => {
    type Fn = (parts: TemplateStringsArray, a: number) => number;

    expectTypeOf<Fn>().not.toExtend<TagFunction<[number]>>();
  });
});
