import { describe } from "@jest/globals";

import { testNumericBuffer } from "./__tests__/test-numeric-buffer";
import { NumericBuffer } from "./numeric-buffer";

describe(`class ${NumericBuffer.name}`, () => {
  testNumericBuffer(
    "new(Indexed, Binary, options?)",
    (Indexed, opts) => new NumericBuffer(Indexed, ArrayBuffer, opts),
  );
});
