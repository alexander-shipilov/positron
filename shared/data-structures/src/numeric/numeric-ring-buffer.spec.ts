import { describe } from "@jest/globals";

import { testNumericRingBuffer } from "./__tests__/test-numeric-ring-buffer";
import { NumericRingBuffer } from "./numeric-ring-buffer";

describe(`class ${NumericRingBuffer.name}`, () => {
  testNumericRingBuffer(
    "new(Indexed, Binary, options)",
    (Indexed, opts) => new NumericRingBuffer(Indexed, ArrayBuffer, opts),
  );
});
