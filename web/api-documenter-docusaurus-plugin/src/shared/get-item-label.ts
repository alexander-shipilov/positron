import type { ApiItem } from "@microsoft/api-extractor-model";
import { ApiItemKind } from "@microsoft/api-extractor-model";

/**
 * The {@link getItemLabel} function formats a human-readable sidebar label for
 * the given `ApiItem`.
 *
 * @param item - The API model item to label.
 *
 * @returns The formatted sidebar label (e.g., `"constructor"` or `"foo()"`).
 *
 * @internal
 */
export function getItemLabel(item: ApiItem): string {
  if (item.kind === ApiItemKind.Constructor) {
    return "constructor";
  }

  if (
    item.kind === ApiItemKind.Function ||
    item.kind === ApiItemKind.Method ||
    item.kind === ApiItemKind.MethodSignature
  ) {
    return `${item.displayName}()`;
  }

  return item.displayName;
}
