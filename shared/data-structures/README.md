# `@positron/data-structures`

Data structures, typed numeric buffers, sequence generators, and sequential
stream readers with multi-item lookahead.

## Buffer

The `Buffer` interface represents a sequential append storage (`write(value)`)
with random-access read (`read(index)`), update (`update(index, value)`), and
tail rollback (`discardFrom(index)`) operations over written elements.

`IndexedBuffer` provides the base implementation backed by an indexed
collection, supporting configurable initial `size` (defaults to
`INDEXED_BUFFER_DEFAULT_SIZE`), `maxSize` (defaults to
`INDEXED_BUFFER_MAX_SIZE`), and `growthStrategy` (defaults to `1.5x` growth).

Two numeric implementations extend `IndexedBuffer`:

- `NumericBuffer` — backed by a resizable `ArrayBuffer` (`ES2024+`),
  expanding capacity in-place via `ArrayBuffer.prototype.resize()` without
  copying existing elements.
- `LegacyNumericBuffer` — compatible with `ES2015–ES2023` environments
  without resizable `ArrayBuffer` support, expanding capacity by allocating a
  new typed array and copying elements via `.set()`.

```ts
import {
  LegacyNumericBuffer,
  NumericBuffer,
} from "@positron/data-structures";

const buffer = new NumericBuffer(Uint32Array, ArrayBuffer, {
  size: 16,
  maxSize: 1024,
  growthStrategy: (current) => current * 2,
});

buffer.write(10); // 0 (returns written index)
const rollback = buffer.write(20); // 1
buffer.size; // 2

buffer.read(0); // 10
buffer.update(0, 42);
buffer.read(0); // 42

buffer.discardFrom(rollback);
buffer.size; // 1

const legacy = new LegacyNumericBuffer(Uint32Array);
```

### Contract Testing

Use `testBuffer` to verify custom `Buffer` implementations against the
interface contract:

```ts
import { describe } from "@jest/globals";
import { testBuffer } from "@positron/data-structures";

describe("CustomBuffer", () => {
  testBuffer(
    () => new CustomBuffer(),
    (count) => Array.from({ length: count }, (_, index) => index),
  );
});
```

## Sequence

Stateful, zero-argument sequence generators (`sequence`, `Sequence`,
`SequenceGenerator`) that advance from an `initial` seed via a step function:

```ts
import { sequence } from "@positron/data-structures";

const powersOfTwo = sequence(16, (current) => current * 2);

powersOfTwo(); // 32
powersOfTwo(); // 64
```

## Stream

The `Stream` interface represents a sequential reader that consumes items one
by one (`consume()`) with non-destructive, cached multi-item lookahead
(`lookahead(nth)`) and `Iterable` support (`[item, index]` entries). `null`
signals end-of-stream (EOF), while `undefined` indicates an out-of-range
lookahead index.

Two implementations are provided:

- `GenericStream` — wraps a sequential reader function `() => TItem | null`
  with an internal lookahead cache.
- `AbstractStream` — subclassable base extending `GenericStream` where
  subclasses implement `protected abstract next()`.

```ts
import { GenericStream } from "@positron/data-structures";

const source = ["a", "b", "c"];
let index = 0;

const stream = new GenericStream(() =>
  index < source.length ? source[index++] : null,
);

stream.lookahead(); // "a"
stream.lookahead(1); // "b" (cached; source is not re-read on consume)
stream.consume(); // "a"
stream.consume(); // "b"
stream.consume(); // "c"
stream.consume(); // null

// Iterate with zero-based indices
for (const [item, index] of stream) {
  console.log(item, index);
}
```

### Contract Testing

Use `testStream` to verify custom `Stream` implementations against the
interface contract:

```ts
import { describe } from "@jest/globals";
import { testStream } from "@positron/data-structures";

describe("CustomStream", () => {
  testStream(
    (items) => new CustomStream(items),
    (count) => Array.from({ length: count }, (_, index) => index),
  );
});
```
