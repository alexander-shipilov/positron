import { hasOwnProperty } from "@positron/utils";

import type { ClassNameProps } from "./class-name-props";
import { CLASS_NAME_PROP } from "./class-name-prop";
import { isClassName } from "./is-class-name";

/**
 * The {@link isClassNameProps} function checks if the passed
 * `maybeClassNameProps` is a properties with defined {@link ClassName}
 *
 * @param maybeClassNameProps - The value to check
 *
 * @public
 */
export function isClassNameProps(
  maybeClassNameProps: unknown,
): maybeClassNameProps is ClassNameProps {
  return (
    hasOwnProperty(maybeClassNameProps, CLASS_NAME_PROP) &&
    isClassName(maybeClassNameProps[CLASS_NAME_PROP])
  );
}
