import type { ReverseSolidus } from "@positron/unicode";

import type { NonNewline } from "../shared/non-newline";

/**
 * The {@link Escape} type represents a two-code-point lookahead
 * starting a valid CSS escape sequence (`\` not followed by `\n`).
 *
 * @public
 */
export type Escape = [ReverseSolidus, NonNewline];
