import type { IdHashToken } from "./id-hash-token";
import type { UnrestrictedHashToken } from "./unrestricted-hash-token";

/**
 * The {@link HashToken} type represents the union of
 * {@link UnrestrictedHashToken} and {@link IdHashToken}.
 *
 * @public
 */
export type HashToken = IdHashToken | UnrestrictedHashToken;
