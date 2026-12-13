/**
 * The {@link DocumenterScope} type defines the package selection strategy for
 * documentation generation.
 *
 * @public
 */
export type DocumenterScope =
  "dependencies" | "shouldPublish" | "targetWithDependencies";

/**
 * The {@link DOCUMENTER_SCOPE} read-only variable provides lookup constants
 * for {@link DocumenterScope}.
 *
 * @public
 */
export const DOCUMENTER_SCOPE: Readonly<{
  [K in DocumenterScope as Capitalize<K>]: K;
}> = Object.freeze({
  Dependencies: "dependencies",
  ShouldPublish: "shouldPublish",
  TargetWithDependencies: "targetWithDependencies",
});
