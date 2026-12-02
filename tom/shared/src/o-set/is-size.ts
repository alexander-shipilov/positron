import { isSafeIntegerNumber } from "@positron/utils";

/**
 *
 */
export function isSize(maybeSize: number): maybeSize is number {
  return isSafeIntegerNumber(maybeSize) && maybeSize >= 0;
}
