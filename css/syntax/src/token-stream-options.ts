import type { Newable } from "@positron/utils";

import type {
  CssInputStream,
  CssParserError,
  CssParserErrorHandler,
  CssParserErrorName,
} from "./@x/syntax-spec";
import type { InputLocation } from "./input-location/input-location";
import type { InputScanner } from "./input-scanner/input-scanner";
import type { TokenBuffer } from "./token-buffer/token-buffer";

export interface TokenStreamOptions {
  /**
   *
   */
  Buffer: Newable<TokenBuffer>;

  /**
   *
   */
  Error?: Newable<
    CssParserError,
    [name: CssParserErrorName, location: InputLocation]
  >;

  /**
   *
   */
  onError?: CssParserErrorHandler;

  /**
   *
   */
  Scanner: Newable<InputScanner, [stream: CssInputStream]>;
}
