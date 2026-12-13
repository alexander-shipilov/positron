import { describe } from "@jest/globals";

import { testNumericLinearBuffer } from "./__tests__/test-numeric-linear-buffer";
import { NumericLinearBuffer } from "./numeric-linear-buffer";

describe(`class ${NumericLinearBuffer.name}`, () => {
  testNumericLinearBuffer(
    "new(Indexed, Binary, options)",
    (Indexed, opts) => new NumericLinearBuffer(Indexed, ArrayBuffer, opts),
  );
});
