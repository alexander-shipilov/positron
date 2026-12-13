import { describe } from "@jest/globals";

import { testNumericLinearBuffer } from "./__tests__/test-numeric-linear-buffer";
import { LegacyNumericLinearBuffer } from "./legacy-numeric-linear-buffer";

describe(`class ${LegacyNumericLinearBuffer.name}<TValue>`, () => {
  testNumericLinearBuffer(
    "new(Indexed, options)",
    (Indexed, opts) => new LegacyNumericLinearBuffer(Indexed, opts),
  );
});
