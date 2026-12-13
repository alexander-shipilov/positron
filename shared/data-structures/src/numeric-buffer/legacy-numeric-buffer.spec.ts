import { describe } from "@jest/globals";

import { testNumericBuffer } from "./__tests__/test-numeric-buffer";
import { LegacyNumericBuffer } from "./legacy-numeric-buffer";

describe(`class ${LegacyNumericBuffer.name}<TValue>`, () => {
  testNumericBuffer(
    "new(Indexed, options?)",
    (Indexed, opts) => new LegacyNumericBuffer(Indexed, opts),
  );
});
