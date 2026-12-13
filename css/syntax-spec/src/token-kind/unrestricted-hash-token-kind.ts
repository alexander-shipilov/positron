/**
 * The {@link UnrestrictedHashTokenKind} type represents the unrestricted
 * `<hash-token>` bit-shifted discriminant (`24 << 21`, bit 21 cleared).
 *
 * @public
 */
export type UnrestrictedHashTokenKind = 0x03000000;

/**
 * The {@link UNRESTRICTED_HASH_TOKEN_KIND} constant represents the
 * unrestricted `<hash-token>` bit-shifted discriminant (`24 << 21`, bit 21
 * cleared).
 *
 * @public
 */
export const UNRESTRICTED_HASH_TOKEN_KIND: UnrestrictedHashTokenKind = 0x03000000;
