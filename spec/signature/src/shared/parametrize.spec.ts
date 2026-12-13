import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Any, Nullish, Optional } from "@positron/utils";

import type {
  SpecParam,
  SpecQuantifyOne,
  SpecQuantifyZeroMore,
  SpecQuantifyZeroOne,
} from "../@x/spec-model";

import type { Parametrize } from "./parametrize";

describe("type Parametrize<A>", () => {
  type X = number;
  type Y = string;

  type Req = SpecParam<SpecQuantifyOne>;
  type Opt = SpecParam<SpecQuantifyZeroOne>;
  type More = SpecParam<SpecQuantifyZeroMore>;

  it("should be `[]` if `A` is `[]`", () => {
    expectTypeOf<Parametrize<[]>>() //
      .toEqualTypeOf<[]>();
  });

  it("should be `Param<'1'>` if `A` is `[X]` and `X` is not optional", () => {
    expectTypeOf<Parametrize<[X]>>() //
      .toEqualTypeOf<[Req]>();
    expectTypeOf<Parametrize<[Nullish<X>]>>() //
      .toEqualTypeOf<[Req]>();
  });

  it("should be `Param<'0..1'>` if `A` is `[X?]` or `X` is optional", () => {
    expectTypeOf<Parametrize<[X?]>>() //
      .toEqualTypeOf<[Opt]>();
    expectTypeOf<Parametrize<[Optional<X>]>>() //
      .toEqualTypeOf<[Opt]>();
    expectTypeOf<Parametrize<[undefined]>>() //
      .toEqualTypeOf<[Opt]>();
  });

  it("should be `[Param<'1'>, Param<'0..1'>]` if `A` is `[X, Y?]`", () => {
    expectTypeOf<Parametrize<[X, Y?]>>() //
      .toEqualTypeOf<[Req, Opt]>();
    expectTypeOf<Parametrize<[X, Optional<Y>]>>() //
      .toEqualTypeOf<[Req, Opt]>();
    expectTypeOf<Parametrize<[X, undefined]>>() //
      .toEqualTypeOf<[Req, Opt]>();
  });

  it("should be `[Param<'0..1'>, Param<'0..1'>]` if `A` is `[X?, Y?]`", () => {
    expectTypeOf<Parametrize<[X?, Y?]>>() //
      .branded.toEqualTypeOf<[Opt, Opt]>();
    expectTypeOf<Parametrize<[Optional<X>, Optional<Y>]>>() //
      .branded.toEqualTypeOf<[Opt, Opt]>();
    expectTypeOf<Parametrize<[undefined, undefined]>>() //
      .branded.toEqualTypeOf<[Opt, Opt]>();
  });

  it("should be `Param<'0..*'>` if `A` is `X[]`", () => {
    expectTypeOf<Parametrize<X[]>>() //
      .toEqualTypeOf<[More]>();
    expectTypeOf<Parametrize<Optional<X>[]>>() //
      .toEqualTypeOf<[More]>();
    expectTypeOf<Parametrize<undefined[]>>() //
      .toEqualTypeOf<[More]>();
  });

  it("should be `Param<'0..*'>` if `A` is `[...X[]]`", () => {
    expectTypeOf<Parametrize<[...X[]]>>() //
      .toEqualTypeOf<[More]>();
    expectTypeOf<Parametrize<[...Optional<X>[]]>>() //
      .toEqualTypeOf<[More]>();
    expectTypeOf<Parametrize<[...undefined[]]>>() //
      .toEqualTypeOf<[More]>();
  });

  it("should be `never` if `A` is `never`", () => {
    expectTypeOf<Parametrize<never>>().toBeNever();
  });

  it("should be `any` if `A` is `any`", () => {
    expectTypeOf<Parametrize<Any>>().toBeAny();
  });
});
