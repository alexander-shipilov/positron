# `@positron/stream`

Sequential stream reader (`GenericStream` and `AbstractStream`) with
multi-item lookahead (`peek(nth)`, `lookahead(count)`) and single-element
backtracking support.

## Usage

```ts
import { GenericStream } from "@positron/stream";

const source = ["a", "b", "c"];
let index = 0;

const stream = new GenericStream(() =>
  index < source.length ? source[index++] : null,
);

stream.peek(); // "a"
stream.peek(1); // "b"
stream.lookahead(2); // ["a", "b"]
stream.consume(); // "a"

stream.reconsume(); // pushes "a" back onto the stream
stream.consume(); // "a"
stream.consume(); // "b"
stream.consume(); // "c"
stream.consume(); // null

// Iterate with zero-based indices
for (const [item, index] of stream) {
  console.log(item, index);
}
```

## Contract Testing

Use `testStream` to verify custom `Stream` implementations against the
interface contract:

```ts
import { describe } from "@jest/globals";
import { testStream } from "@positron/stream";

describe("CustomStream", () => {
  testStream(
    (items) => new CustomStream(items),
    (count) => Array.from({ length: count }, (_, index) => index),
  );
});
```

