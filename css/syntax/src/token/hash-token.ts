/**
 * The {@link HashToken} type represents the `<hash-token>` bit-shifted
 * discriminant (`24 << 21`, bit 21 cleared).
 *
 * @public
 */
export type HashToken = 0x03000000;

/**
 * The {@link HASH_TOKEN} constant represents the `<hash-token>` bit-shifted
 * discriminant (`24 << 21`, bit 21 cleared).
 *
 * @public
 */
export const HASH_TOKEN: HashToken = 0x03000000;
