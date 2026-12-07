import type { IsNever } from "@positron/utils";

import type { GenericCategory } from "../generic-category";

import type { ReferenceKind } from "./reference-kind";

/**
 * The {@link Reference} type represents the category of an entity that holds
 * a direct type or value reference without signature parameters.
 *
 * @typeParam TValue - Optional referenced value or type metadata; defaults to
 * `never` when omitted.
 *
 * @public
 */
export type Reference<TValue = never> =
  IsNever<TValue> extends true
    ? GenericCategory<ReferenceKind>
    : GenericCategory<ReferenceKind> & { value: TValue };
