/**
 * The {@link IdHashTokenKind} type represents the `"id"`-flagged
 * `<hash-token>` bit-shifted discriminant (`25 << 21`, bit 21 set).
 *
 * @public
 */
export type IdHashTokenKind = 0x03200000;

/**
 * The {@link ID_HASH_TOKEN_KIND} constant represents the `"id"`-flagged
 * `<hash-token>` bit-shifted discriminant (`25 << 21`, bit 21 set).
 *
 * @public
 */
export const ID_HASH_TOKEN_KIND: IdHashTokenKind = 0x03200000;
