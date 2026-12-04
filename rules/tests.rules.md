# Testing Rules

## 1. Framework and Tooling

- Tests MUST be written in TypeScript using Jest.

- Test primitives (`describe`, `it`, `expect`, `jest`) MUST be imported from
  `"@jest/globals"`.

- Compile-time type assertions MUST use `expectTypeOf` from `"expect-type"`.

## 2. File Organization and Naming

- Every test file MUST correspond to one or more concrete entities, a module,
  or a package; abstract or orphan test suites are prohibited.

- A specification file (`*.spec.ts`) for a single entity MUST reside in the
  same directory as the entity file and share its base name.

- A specification file covering multiple entities MUST reside in their nearest
  common ancestor directory.

- A specification or test file covering an entire package or module (or a
  subset thereof) MUST be named after the package or module and reside in its
  root directory (`src/` for a package, or the module directory for a module).

- Every specification `it(...)` description SHOULD begin with the word
  `"should"`.

- Regression / bug test files (`*.test.ts`) MUST NOT pollute source
  directories; they MUST be placed in a `__tests__/` directory located in the
  nearest ancestor directory of the target entity (or the nearest common
  ancestor directory if multiple entities are covered).

- Shared test helpers used by multiple test files MUST be placed in a
  `__tests__/` directory located in their nearest common ancestor directory.

- Test fixtures (`*.fixtures.*`) MUST be placed in a `__fixtures__/` directory
  located in the nearest common ancestor directory of the tests that consume
  them.

## 3. Test Categories

Tests are divided into two categories:

- **Specifications (`*.spec.ts`):** Verify that an entity, module, or package
  conforms to its documented contract. Specification files MUST NOT contain
  regression tests for specific bug fixes.

- **Unit / Regression Tests (`*.test.ts`):** Verify specific edge cases and
  bug fixes.

## 4. Specification Format

All `describe(...)` block titles in specifications and regression tests MUST
conform to the W3C EBNF grammar defined in `test-name.ebnf`.

### Function Specification

```ts
describe("function <name><TParams>?(<params>)", () => {
  it("should return / throw / do something if <predicate>", () => {
    // ...
  });
});
```

### Class Specification

```ts
describe("abstract? class <Name><TParams>?", () => {
  describe("::<staticProperty>", () => {
    it("should be ... if <predicate>", () => {
      // ...
    });
  });

  describe("::<staticMethod><TParams>?(<params>)", () => {
    it("should return / throw ... if <predicate>", () => {
      // ...
    });
  });

  describe("new <TParams>?(<params>)", () => {
    it("should create / throw ... if <predicate>", () => {
      // ...
    });
  });

  describe("<TParams>?(<params>)", () => {
    it("should return / throw ... if <predicate>", () => {
      // ...
    });
  });

  describe(".[...<indexKey>]", () => {
    it("should be ... if <predicate>", () => {
      // ...
    });
  });

  describe(".<property>", () => {
    it("should be ... if <predicate>", () => {
      // ...
    });
  });

  describe(".<instanceMethod><TParams>?(<params>)", () => {
    it("should return / throw ... if <predicate>", () => {
      // ...
    });
  });

  describe(".[Symbols.iterator](<params>)", () => {
    it("should return / throw ... if <predicate>", () => {
      // ...
    });
  });
});
```

When a class implements an interface that provides a shared contract test
suite (such as `testStream`), the class specification MUST invoke the shared
contract suite first, followed by `describe(...)` blocks verifying additional
behavioral guarantees specific to the class contract (e.g., caching or
avoiding redundant reader calls).

### Interface Specification

```ts
describe("interface <Name><TParams>?", () => {
  describe("new(<params>)", () => {
    it("should construct ... if <predicate>", () => {
      // ...
    });
  });

  describe("(<params>)", () => {
    it("should return / throw ... if <predicate>", () => {
      // ...
    });
  });

  describe(".[...<indexKey>]", () => {
    it("should be ... if <predicate>", () => {
      // ...
    });
  });

  describe(".<property>", () => {
    it("should be ... if <predicate>", () => {
      // ...
    });
  });

  describe(".<method><TParams>?(<params>)", () => {
    it("should return / throw ... if <predicate>", () => {
      // ...
    });
  });
});
```

### Enum Specification

```ts
describe("enum <Name>", () => {
  describe(".<Symbols>", () => {
    it("should equal <value>", () => {
      // ...
    });
  });
});
```

### Constant or Variable Specification

```ts
describe("constant <NAME>", () => {
  it("should be / contain ...", () => {
    // ...
  });
});

describe("variable <name>", () => {
  it("should be / contain ...", () => {
    // ...
  });
});
```

### TypeMap Specification

```ts
describe("type <Name><TParams>?", () => {
  it("should be / construct ...", () => {
    // ...
  });
});
```

### Signature & Ordering Notation

- `<params>`: comma-separated list of parameters (`a, b?, ...rest`).

- `<TParams>?`: optional generic parameter list enclosed in `<...>` with the
  same syntax as `<params>`, except rest parameters are omitted (e.g.,
  `<T, U?>`).

- Required parameter: `<name>`; optional parameter: `<name>?`; rest
  parameter: `...<name>`.

- Static member prefix: `::<name>`; instance member prefix: `.<name>`;
  optional member suffix: `?` (e.g., `.prop?`, `.method?()`, `::prop?`);
  index signature: `.[...<key>]` / `::[...<key>]`; computed or symbol key:
  `.[<symbol>]` / `::[<symbol>]`.

- Symbols sub-blocks MUST follow this order: entity-level assertions -> static
  properties -> static methods -> `new(...)` -> `(...)` -> index signatures ->
  instance properties -> instance methods.

- `<predicate>`: concise condition using backticks for parameter names,
  external types, code snippets, and literals (e.g., ``"`count` is equal to
  `0`"``, ``"`count` is omitted"``).

## 5. Regression / Bug Test Format (`*.test.ts`)

- Tests verifying bug fixes for an entity MUST be wrapped in the same outer
  entity `describe(...)` signature used in specifications.

- Inside the entity `describe(...)`, each bug MUST have its own dedicated
  `describe(...)` block (one `describe` per bug).

- If an issue tracker identifier exists, the inner `describe` title MUST use
  the format `[ID]: short problem description`.

```ts
describe("function <name>(<params>)", () => {
  describe("[ISSUE-42]: handle negative zero input", () => {
    it("should return `0` when `-0` is passed", () => {
      // ...
    });
  });
});
```

## 6. Long Description Formatting

Long test descriptions MAY be wrapped across multiple lines using escaped
newlines in string literals (without string concatenation) or template
literals, aligned to the first character after the opening quote:

```ts
describe("Long suite description wrapped \
          across lines", () => {
  it(`should behave as expected when
      condition holds`, () => {
    // ...
  });
});
```
