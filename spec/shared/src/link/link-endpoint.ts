import type { Quantify } from "../quantify/quantify";

/**
 * The {@link LinkEndpoint} interface represents an endpoint of a link, pairing
 * a value with its occurrence quantifier.
 *
 * @typeParam TValue - The type of the endpoint value.
 *
 * @typeParam TQuantify - The type of the {@link Quantify} quantifier applied
 * to the endpoint.
 *
 * @public
 */
export interface LinkEndpoint<
  TValue = unknown,
  TQuantify extends Quantify = Quantify,
> {
  /**
   * The {@link LinkEndpoint.quantify} read-only property represents the
   * occurrence quantifier of the endpoint.
   */
  readonly quantify: TQuantify;

  /**
   * The {@link LinkEndpoint.value} read-only property represents the value of
   * the endpoint.
   */
  readonly value: TValue;
}
