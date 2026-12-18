# `@positron/data-structures`

Data structures, typed numeric buffers, sequence generators, and sequential
stream readers with multi-item lookahead.

## Buffer

The `BufferLike` interface extends `Sized<number>` and provides read-only
random access (`read(index)`) over active elements. Two branches extend it:

- `LinearBuffer` — sequential append (`write(value)`), random-access update
  (`update(index, value)`), and tail rollback (`discardFrom(index)`).
- `RingBuffer` — extends `BufferLike` and `Queue` with random-access update
  (`update(index, value)`) and `clear()`.

`IndexedLinearBuffer` and `IndexedRingBuffer` extend `ResizableIndexed` as
base implementations backed by an indexed collection, configured via
`ResizableIndexedOptions` with required `size` and `growthStrategy`, plus
optional `maxSize` (defaults to `MAX_INDEXED_LENGTH`).

Array-backed implementations extend those bases with required `size` and
`growthStrategy`:

- `ArrayLinearBuffer` — extends `IndexedLinearBuffer` over a standard `Array`.
- `ArrayRingBuffer` — extends `IndexedRingBuffer` over a standard `Array`.

Numeric implementations extend those same bases with required `size` and
`growthStrategy`:

- `NumericLinearBuffer` and `NumericRingBuffer` — backed by a resizable
  `ArrayBuffer` (`ES2024+`), expanding capacity in-place via
  `ArrayBuffer.prototype.resize()`.
- `LegacyNumericLinearBuffer` and `LegacyNumericRingBuffer` — compatible with
  `ES2015–ES2023` environments without resizable `ArrayBuffer` support,
  expanding capacity by allocating a new typed array and copying elements via
  `.set()`.

```ts
import {
  ArrayLinearBuffer,
  ArrayRingBuffer,
  exponential,
  growth,
  LegacyNumericLinearBuffer,
  linear,
  NumericLinearBuffer,
  NumericRingBuffer,
} from "@positron/data-structures";

const linearBuffer = new NumericLinearBuffer(Uint32Array, ArrayBuffer, {
  size: 16,
  maxSize: 1024,
  growthStrategy: growth(exponential(2)),
});

linearBuffer.write(10); // 0 (returns written index)
const rollback = linearBuffer.write(20); // 1
linearBuffer.size; // 2

linearBuffer.read(0); // 10
linearBuffer.update(0, 42);
linearBuffer.read(0); // 42

linearBuffer.discardFrom(rollback);
linearBuffer.size; // 1

const legacyLinear = new LegacyNumericLinearBuffer(Uint32Array, {
  size: 16,
  growthStrategy: growth(linear(1024)),
});

const ringBuffer = new NumericRingBuffer(Uint32Array, ArrayBuffer, {
  size: 16,
  growthStrategy: growth(exponential(2)),
});

ringBuffer.enqueue(10);
ringBuffer.enqueue(20);
ringBuffer.dequeue(); // 10

const arrayLinear = new ArrayLinearBuffer<string>({
  size: 16,
  growthStrategy: growth(exponential(1.5)),
});
const arrayRing = new ArrayRingBuffer<string>({
  size: 16,
  growthStrategy: growth(exponential(1.5)),
});
```

### Contract Testing

Use `testLinearBuffer` and `testRingBuffer` to verify custom `LinearBuffer`
and `RingBuffer` implementations against their respective contracts:

```ts
import { describe } from "@jest/globals";
import { testLinearBuffer, testRingBuffer } from "@positron/data-structures";

describe("CustomLinearBuffer", () => {
  testLinearBuffer(
    () => new CustomLinearBuffer(),
    (count) => Array.from({ length: count }, (_, index) => index),
  );
});

describe("CustomRingBuffer", () => {
  testRingBuffer(
    () => new CustomRingBuffer(),
    (count) => Array.from({ length: count }, (_, index) => index),
  );
});
```

## Growth

Non-decreasing numeric step generators typed as `GrowthStrategy`
(`SequenceGenerator<number>`):

- `exponential(factor)` — multiplies `current` by `factor` (`factor >= 1`).
- `linear(step)` — adds `step` to `current` (`step >= 0`).
- `growth(strategy)` — validates that every step produces a finite value
  greater than or equal to `current` (`RangeError` otherwise).

```ts
import { exponential, growth, linear } from "@positron/data-structures";

const multiply = growth(exponential(1.5));
const add = growth(linear(1024));

multiply(16); // 24
add(1024); // 2048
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

The `Stream` interface represents a sequential reader that reads items one by
one (`read()`) with non-destructive, cached multi-item lookahead
(`lookahead(nth)`) and `Iterable` support (`[item, index]` entries). End of
stream is modeled as a regular stream item matched by the `isEnd` type guard
(`TypeGuard<TItem, TEnd>`).

`size` tracks the total number of items returned by `read()`, counting the
first terminal end item once. Subsequent reads repeat that terminal item
without increasing `size`. Passing a non-unsigned 32-bit integer offset to
`lookahead(nth)` throws a `RangeError`.

Two implementations are provided:

- `AbstractStream` — subclassable base implementing `Stream` over a
  `StreamCache` (`options.Cache`, defaulting to `ArrayRingBuffer`, configured
  via `options.cache` with default `size: 16` and
  `growthStrategy: growth(exponential(1.5))`), where subclasses provide
  `public abstract readonly isEnd` and `protected abstract readonly next`.
- `GenericStream` — concrete subclass of `AbstractStream` accepting `next`,
  `isEnd`, and optional `options`.

```ts
import {
  ArrayRingBuffer,
  GenericStream,
  growth,
  linear,
} from "@positron/data-structures";

const source = ["a", "b", "c"];
let index = 0;

const stream = new GenericStream<string | null, null>(
  () => (index < source.length ? source[index++] : null),
  (item): item is null => item === null,
  {
    Cache: ArrayRingBuffer,
    cache: {
      size: 8,
      growthStrategy: growth(linear(8)),
    },
  },
);

stream.lookahead(); // "a"
stream.lookahead(1); // "b" (cached; source is not re-read on read)
stream.read(); // "a"
stream.read(); // "b"
stream.read(); // "c"
stream.read(); // null
stream.size; // 4

// Iterate with zero-based indices
for (const [item, itemIndex] of stream) {
  console.log(item, itemIndex);
}
```

### Contract Testing

Use `testStream` and `testStreamCache` to verify custom `Stream` and
`StreamCache` implementations against their respective contracts:

```ts
import { describe } from "@jest/globals";
import { testStream, testStreamCache } from "@positron/data-structures";

describe("CustomStream", () => {
  testStream<string | null, null>(
  (items, end) => new CustomStream(items, end),
  (count) => Array.from({ length: count }, (_, index) => String(index)),
  null,
  );
});

describe("CustomStreamCache", () => {
  testStreamCache(
  () => new CustomStreamCache(),
  (count) => Array.from({ length: count }, (_, index) => index),
  );
});
```

## Resizable

The `Sized` interface models a non-optional `size` value with an optional
`maxSize` upper bound governed by a caller-supplied `isValid` check and an
`OrderComparator` binary relation (`v1 >= v2`).

Two base implementations are provided:

- `AbstractResizable` — implements `Sized` with a shallowly frozen
  `protected readonly options` snapshot and a `protected resize(nextSize)`
  helper for subclassing.
- `GenericResizable` — extends `AbstractResizable` and exposes
  `public resize(nextSize)` for composition.

```ts
import { GenericResizable } from "@positron/data-structures";

interface Dimensions {
  readonly height: number;
  readonly width: number;
}

const viewport = new GenericResizable<Dimensions>({
  size: { width: 1200, height: 600 },
  maxSize: { width: 1920, height: 1080 },
  isValid: ({ width, height }) => width >= 0 && height >= 0,
  comparator: (v1, v2) => v1.width >= v2.width && v1.height >= v2.height,
});

viewport.resize({ width: 800, height: 900 }); // { width: 800, height: 900 }
viewport.size; // { width: 800, height: 900 }
```
