# `@positron/stream`

Sequential stream reader (`GenericStream`) with lookahead and single-element
backtracking support.

## Usage

```ts
import { GenericStream, STREAM_END } from "@positron/stream";

const source = ["a", "b", "c"];
let index = 0;

const stream = new GenericStream(() =>
  index < source.length ? source[index++] : STREAM_END,
);

stream.peek(); // "a"
stream.lookahead(2); // ["a", "b"]
stream.consume(); // "a"

stream.reconsume(); // pushes "a" back onto the stream
stream.consume(); // "a"
stream.consume(); // "b"
stream.consume(); // "c"
stream.consume(); // STREAM_END
```

## Contract Testing

Use `testStream` to verify custom `Stream` implementations against the
interface contract:

```ts
import { describe } from "@jest/globals";
import { testStream } from "@positron/stream";

describe("CustomStream", () => {
  testStream((items) => new CustomStream(items));
});
```
