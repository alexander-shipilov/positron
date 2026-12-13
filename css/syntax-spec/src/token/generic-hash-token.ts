import type { CodePoint } from "@positron/unicode";

import type { Flag } from "../flag/flag";
import type { GenericHashTokenKind } from "../token-kind/generic-hash-token-kind";

import type { CodePointsToken } from "./code-points-token";

/**
 * The {@link GenericHashToken} interface represents a CSS `<hash-token>`
 * carrying identifier code points and an `"id"` type flag.
 *
 * @typeParam TKind - The specific {@link GenericHashTokenKind} discriminant.
 *
 * @typeParam TId - The {@link Flag} indicating whether the hash token has the
 * `"id"` type flag.
 *
 * @public
 */
export interface GenericHashToken<
  TKind extends GenericHashTokenKind = GenericHashTokenKind,
  TId extends Flag = Flag,
> extends CodePointsToken<TKind, readonly [CodePoint, ...CodePoint[]]> {
  /**
   * The {@link GenericHashToken.id} read-only property returns
   * {@link TrueFlag} if the hash token has the `"id"` type flag, or
   * {@link FalseFlag} if it is unrestricted.
   */
  readonly id: TId;
}
