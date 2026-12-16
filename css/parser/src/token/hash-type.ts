/**
 * The {@link HashType} type represents the type flag literals of a
 * {@link HashToken}.
 *
 * @public
 */
export type HashType = "id" | "unrestricted";

/**
 * The {@link HASH_TYPE} constant defines frozen flag literals for
 * {@link HashToken}.
 *
 * @public
 */
export const HASH_TYPE = Object.freeze({
  Id: "id",
  Unrestricted: "unrestricted",
} as const satisfies Record<string, HashType>);
