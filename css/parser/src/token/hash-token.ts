import type { TokenKindHash } from "../token-kind/token-kind-hash";

import type { CodePointsToken } from "./code-points-token";
import type { HashType } from "./hash-type";

/**
 * The {@link HashToken} interface represents a CSS `<hash-token>` with a
 * {@link HashType} flag (`"id"` or `"unrestricted"`).
 *
 * @public
 */
export interface HashToken extends CodePointsToken<TokenKindHash> {
  /**
   * The {@link HashToken.hashType} read-only property returns the
   * {@link HashType} flag of this hash token.
   */
  readonly hashType: HashType;
}
