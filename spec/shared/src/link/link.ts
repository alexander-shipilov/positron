import type { LinkEndpoint } from "./link-endpoint";

/**
 * The {@link Link} interface represents a directed relationship between a
 * source endpoint and a target endpoint.
 *
 * @typeParam TSource - The type of the source {@link LinkEndpoint}.
 *
 * @typeParam TTarget - The type of the target {@link LinkEndpoint}.
 *
 * @public
 */
export interface Link<
  TSource extends LinkEndpoint,
  TTarget extends LinkEndpoint,
> {
  /**
   * The {@link Link.source} read-only property represents the source endpoint
   * of the link.
   */
  readonly source: TSource;

  /**
   * The {@link Link.target} read-only property represents the target endpoint
   * of the link.
   */
  readonly target: TTarget;
}
