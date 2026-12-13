import type { IdHashTokenKind } from "./id-hash-token-kind";
import type { UnrestrictedHashTokenKind } from "./unrestricted-hash-token-kind";

/**
 * The {@link GenericHashTokenKind} type represents the union of hash token
 * discriminants ({@link UnrestrictedHashTokenKind} or
 * {@link IdHashTokenKind}).
 *
 * @public
 */
export type GenericHashTokenKind = IdHashTokenKind | UnrestrictedHashTokenKind;
