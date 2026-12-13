import type { FullStop } from "@positron/unicode";

import type { Digit } from "./digit";
import type { Sign } from "./sign";

export type NumericFirst = Digit | FullStop | Sign;
