import type { Asterisk, Solidus } from "@positron/unicode";

import type { Input } from "./input";

/**
 * @public
 */
export type CommentStart = Input<[Solidus, Asterisk]>;
