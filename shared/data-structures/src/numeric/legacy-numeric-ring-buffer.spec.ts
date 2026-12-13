import { describe } from "@jest/globals";

import { testNumericRingBuffer } from "./__tests__/test-numeric-ring-buffer";
import { LegacyNumericRingBuffer } from "./legacy-numeric-ring-buffer";

describe(`class ${LegacyNumericRingBuffer.name}<TValue>`, () => {
  testNumericRingBuffer(
    "new(Indexed, options)",
    (Indexed, opts) => new LegacyNumericRingBuffer(Indexed, opts),
  );
});
