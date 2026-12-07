# TypeScript Code Rules

## 1. General Requirements

- All source and test code MUST be written in TypeScript with strict type
  checking enabled.

- Default exports (`export default`) are prohibited; only named exports MUST
  be used.

- Direct usage of the `any` type is prohibited; use `unknown`, well-defined
  generic constraints, or the `Any` alias from `@positron/utils` when an
  unconstrained type is unavoidable.

- Direct usage of the empty object type `{}` is prohibited; use `object` or
  `Record<string, never>` instead.

- Where TypeScript syntax strictly requires `any` (such as mixin constructor
  signatures), an inline `// eslint-disable-next-line` comment with
  justification MUST be present.

- TypeScript `enum` declarations are prohibited because they restrict values
  to narrow primitives, prevent dynamic computation and object spread
  composition, emit runtime code that cannot be exported via `export type`,
  and do not structurally match plain literal variables without casts; define
  a literal union type (`<Name>`) paired with a frozen `UPPER_SNAKE_CASE`
  lookup constant (`<NAME> = Object.freeze({ ... } as const)`) instead:

  ```ts
  export type HashType = "id" | "unrestricted";

  export const HASH_TYPE = Object.freeze({
    Id: "id",
    Unrestricted: "unrestricted",
  } as const satisfies Record<string, HashType>);
  ```

- TypeScript `namespace` declarations are prohibited in source code (only ES
  modules MUST be used); `namespace` is permitted solely in ambient
  declaration files (`*.d.ts`).

- All packages MUST pass the linter configured via `@positron/eslint-config`
  (or `@positron/eslint-config-react`).

- TSDoc comments and specification files (`*.spec.ts`) together serve as the
  single source of truth for the implemented contract.

## 2. Complexity and Signatures

- The cyclomatic complexity of any function or method MUST NOT exceed **7**.

- A function or method MUST NOT declare more than **5** parameters (a rest
  parameter counts as 1). Having 3 or fewer parameters is RECOMMENDED.

- Every class property, method, and constructor MUST specify an explicit
  access modifier (`public`, `protected`, or `private`).

## 3. Block Structure and Control Flow

- All local variable declarations (`const`, `let`) MUST be placed at the very
  beginning of their enclosing block, followed by a single blank line before
  subsequent statements.

- A `return` statement MUST be the last statement in its block and MUST be
  preceded by a single blank line (unless it is the sole statement in the
  block).

- Multiple consecutive blank lines MUST be collapsed into a single blank line.

- Flat early `return` statements are permitted for simple guard checks or
  case dispatching. However, when the primary path performs multi-line work
  (such as loops or accumulation) while the fallback path returns a simple
  default value, prefer structuring the conditional as a descending `return`
  ladder:

  ```ts
  // Flat dispatch ladder (early returns for independent cases):
  public negNumericValue($this: NumNumericValue): NumNumericValue {
    const { impl } = this;

    if ($this instanceof impl.CSSMathNegate) {
      return impl.getMathUnaryInternalSlots($this).value;
    }

    if ($this instanceof impl.CSSUnitValue) {
      const slots = impl.getUnitValueInternalSlots($this);

      return new impl.CSSUnitValue(-slots.value, slots.unit);
    }

    return new impl.CSSMathNegate($this);
  }

  // Nested return ladder (positive branches with fallback returns):
  protected collapseSameUnitArgs(
    values: readonly [NumNumericValue, ...NumNumericValue[]],
    reducer: (acc: number, value: number) => number,
  ): Nullish<NumUnitValue> {
    const { impl } = this;
    const { CSSUnitValue } = impl;

    if (values[0] instanceof CSSUnitValue) {
      let { unit, value: result } = impl.getUnitValueInternalSlots(values[0]);

      for (let i = 1; i < values.length; i++) {
        const item = values[i];

        if (item instanceof CSSUnitValue) {
          const { unit: itemUnit, value: itemValue } =
            impl.getUnitValueInternalSlots(item);

          if (itemUnit === unit) {
            result = reducer(result, itemValue);
            unit = itemUnit;

            continue;
          }
        }

        return null;
      }

      return new CSSUnitValue(result, unit);
    }

    return null;
  }
  ```

## 4. Naming and Structural Constraints

- Entity casing MUST follow its semantic role:

  - `UPPER_SNAKE_CASE` — primitive constants and pure key/value lookup
    objects without methods or logic (e.g., `const MAX_SIZE = 100`,
    `const UNIT = Object.freeze({ ... } as const)`).

  - `PascalCase` — classes, interfaces, type aliases, ambient namespaces,
    and constant objects containing methods or behavior (e.g., `Units`).

  - `camelCase` — functions, methods, parameters, local variables, and
    function-valued constants (e.g., `const parseXml = ...`).

- Generic type parameters MUST begin with the uppercase prefix `T` followed by
  a descriptive name (e.g., `TValue`, `TItem`). Single-letter names (`T`,
  `U`, `V`) are permitted but discouraged.

- The inspected target parameter of a type-guard function or method MAY have
  any input type (`unknown` or a narrower domain type) and MUST begin with
  the `maybe` prefix (e.g., `maybeString`, `maybeIdentifier`).

- Acronyms and initialisms in identifiers MUST be treated as regular words
  and formatted in standard `camelCase` or `PascalCase` (e.g., `CssUnit`,
  `DomParser`, `parseXml` rather than `CSSUnit`, `DOMParser`, `parseXML`).

- Identifiers with ambiguous word boundaries (such as `parseXMLs`, `HTMLs`,
  or `DOMsParser`) are prohibited.

- A class (including its inheritance hierarchy) MUST NOT declare both a
  `static` member and an instance member with the same name (including
  overloaded methods), as this creates unresolvable ambiguity in
  `@microsoft/tsdoc` declaration references.

- Within a single package, two distinct entities in the same declaration
  space (value space or type space) MUST NOT share the same name.

- An exported entity tagged with `@public` MUST NOT begin with an underscore
  (`_`).

- An exported entity tagged with `@internal` that is re-exported from the
  package entry point (`src/index.ts`) MUST begin with an underscore (`_`) to
  satisfy API Extractor rule `ae-internal-missing-underscore`.
