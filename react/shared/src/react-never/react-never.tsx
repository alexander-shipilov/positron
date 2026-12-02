import { never } from "@positron/utils";

/**
 * The {@link ReactNever} component throws exception while be rendered.
 *
 * @public
 */
export function ReactNever(): never {
  return never("Cannot render `ReactNever` component");
}
