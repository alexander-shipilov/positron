import type { Reference } from "@positron/types";

import { typeOf } from "../type/type-of";
import { Types } from "../type/types";

/**
 * The {@link isReference} function determines whether the passed
 * `maybeReference` is a {@link @positron/types#Reference}.
 *
 * @param maybeReference - The value to be tested for being a
 * {@link @positron/types#Reference}.
 *
 * @returns The boolean value `true` if the given `maybeReference` is a
 * {@link @positron/types#Reference}. Otherwise, `false`.
 *
 * @public
 */
export function isReference(
  maybeReference: unknown,
): maybeReference is Reference {
  const maybeReferenceType = typeOf(maybeReference);

  return (
    maybeReferenceType === Types.Function || //
    maybeReferenceType === Types.Object
  );
}
