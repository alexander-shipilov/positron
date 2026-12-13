/**
 * The {@link CdcTokenKind} type represents the `<CDC-token>` bit-shifted
 * discriminant (`4 << 21`).
 *
 * @public
 */
export type CdcTokenKind = 0x00800000;

/**
 * The {@link CDC_TOKEN_KIND} constant represents the `<CDC-token>` bit-shifted
 * discriminant (`4 << 21`).
 *
 * @public
 */
export const CDC_TOKEN_KIND: CdcTokenKind = 0x00800000;
