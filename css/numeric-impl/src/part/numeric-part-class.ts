import type { Newable } from "@positron/utils";

import type { ImplNumeric } from "../@x/css-numeric-impl-types";

/**
 * @public
 */
export type NumericPartClass<
  TPart extends Partial<ImplNumeric>,
  TImpl extends Partial<ImplNumeric>,
  TRest extends readonly unknown[] = [],
> = Newable<TPart, [impl: TImpl, ...TRest]>;
