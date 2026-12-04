# AI Agent Processing and Testing Rules

## 1. Scope and Purpose

This specification defines the automated workflow and strict constraints for
AI agents processing packages, documentation, and tests in accordance with
`docs.rules.md`, `ts-files.rules.md`, `ts-code.rules.md`, `package.rules.md`,
`tests.rules.md`, and `nullable.rules.md`.

## 2. Glossary

- **Entity:** Any construct with a contract (constant, variable, function,
  class, interface, type, enum, method, property, constructor, or call
  signature). A sequence of statements is not an entity.

- **Local entity:** An entity not exported from its containing file.

- **Exported entity:** An entity exported from its containing file via
  `export`.

- **Top-level entity:** A module-level entity that can be relocated to
  another file by updating only `import` and `export` statements. Class
  members, nested functions, functions inside `static { ... }` blocks, and
  nested or anonymous classes are not top-level entities.

## 3. Permitted and Prohibited Actions

### Permitted

- Adding, updating, and removing TSDoc and implementation comments.

- Renaming files and moving top-level entities into dedicated files per
  `ts-files.rules.md`.

- Replacing directory imports with direct file imports.

- Deleting empty files and intermediate barrel files (`src/**/index.ts`).

- Updating root `src/index.ts` exports to match release tags (`@public` and
  `_`-prefixed `@internal`) with a top-level `@packageDocumentation` comment.

- Migrating package configuration files (`package.json`, `tsconfig.json`,
  `config/rig.json`, `eslint.config.mjs`, `jest.config.mjs`, `README.md`)
  to `package.rules.md`.

- Renaming local entities and function, method, or type parameters along with
  all references.

- Formatting block layout when writing or updating code: placing variable
  declarations at the top of their enclosing block followed by a blank line,
  placing a blank line before `return` statements (when not alone in a block),
  collapsing consecutive blank lines to one, and structuring conditional
  branches as a `return` ladder (`ts-code.rules.md`).

### Prohibited

- Altering runtime behavior or program logic.

- Altering the signatures or contracts of exported entities.

- Deleting non-empty source files (other than intermediate `index.ts` files).

- Refactoring or optimizing code logic, or modifying existing test assertions.

- Adding new `import` statements to a source file solely to satisfy
  `{@link}` references (imports inside `@example` fenced code blocks are
  permitted and required for self-contained examples).

## 4. Blocking Stop Conditions

Before modifying any files, the agent MUST verify all conditions below. If any
condition triggers, processing MUST halt immediately and report the violation:

| # | Condition |
| :- | :--- |
| **1** | An exported entity (`export`)—including any individual overload signature of an exported overloaded function—lacks an explicit `@public` or `@internal` release tag. |
| **2** | An existing file name violates `kebab-case` (`ts-files.rules.md`) and cannot be unambiguously mapped to an entity. |
| **3** | Code contains an identifier with an ambiguous word boundary (e.g., `parseXMLs`, `DOMsParser`). |
| **4** | A `mv` operation would overwrite an existing non-empty file. |
| **5** | Any transformation introduces a naming conflict or circular dependency. |
| **6** | Two distinct entities in the same declaration space (value or type) share an identical name within the package. |
| **7** | A class (including its inheritance hierarchy) declares both `static` and instance members with the same name (including overloads). |
| **8** | Any path in the generated script resolves outside the target working directory (e.g., via `..`, `/`, or `~`). |
| **9** | A source file contains a default export (`export default`). |

## 5. Missing Documentation & External `{@link}` Handling

### Missing Documentation

- If an **exported entity** (or any overload signature of an exported
  function) lacks `@public` or `@internal`, trigger **Stop Condition #1**.

- If a **local top-level entity** (without `export`) lacks a TSDoc block,
  generate a minimal block ending with `@internal` (omitting `@remarks`,
  `@example`, and non-critical `@throws`). For overloaded local functions,
  document each overload signature with `@internal` and leave the
  implementation signature undocumented.

- If an `@internal` top-level entity already has a TSDoc block, preserve its
  prose (fixing only grammar or factual errors and ensuring `@internal` is the
  final tag).

- If a `@public` top-level entity has only a release tag without prose,
  generate a full TSDoc block per `docs.rules.md`.

### External `{@link}` Resolution Policy

- **Full Qualified Path:** References to entities from documented workspace
  or external packages MUST use the full `package-path entity` syntax
  (`{@link package/path#Entity.member}`) conforming to `docs-link.ebnf`,
  derived strictly from actual `import` specifiers or workspace metadata
  (e.g., `{@link @positron/core/utils#Parser.parse}`).

- **Mandatory Fallback to Backticks:** If an external entity cannot be
  unambiguously resolved to a valid `package/path#Entity.member` target (e.g.,
  the target package lacks TSDoc metadata, is a third-party or Node runtime
  library, or is not imported in context), the agent MUST NOT guess or invent
  a `{@link}` path and MUST instead render the entity name in backticks
  (e.g., `` `ExternalEntity` ``).

## 6. Agent Testing Rules

When generating or updating tests, follow `tests.rules.md` for file placement,
categories, and block naming, and strictly enforce these constraints:

### General Constraints

- **Line Endings & Length:** Strictly use `LF` (`\n`) line endings and keep
  all lines within **80 characters** (including `describe` and `it` strings).

- **Manual Line Wrapping:** Wrap `describe`/`it` titles exceeding 80 chars
  manually without `+` concatenation, aligning subsequent lines with the
  first character after the opening quote (`\` for `'...'`/`"..."`, direct
  newline for `` `...` ``).

- **Type-Only Imports:** Always use `import type` for interfaces, type aliases,
  and utility types.

- **No Duplicate Assertions:** Never repeat the same assertion across multiple
  `it` blocks in a single file.

### Type-Level Testing Rules

- **Pure TypeMap Assertions:** Do not instantiate classes, collections, or dummy
  objects (`new Map()`, `{} as ...`). Use generic type arguments directly
  (e.g., `expectTypeOf<A>().toExtend<B>()`).

- **Unreachable Value-Level Checks:** Only when value-level syntax is
  unavoidable (e.g., testing type narrowing), place `declare const` at the
  module top level and wrap value-level expressions inside `it` in
  `void (() => { ... });` preceded by
  `// eslint-disable-next-line @typescript-eslint/no-meaningless-void-operator`.
  Never use `if (false)`.

- **Scope of Assertions:**
  - Verify structural assignability (`toExtend` / `not.toExtend`) between
    independent, non-inheriting branches of a type hierarchy.
  - Only test individual members when they involve conditional types, mapped
    types, type guards, or complex type transformations.
  - Do NOT invent compatibility tests against external or standard library
    types (`Set`, `Map`, `Promise`, etc.) unless explicitly requested.

- **Strict Prohibitions (Anti-Patterns):**
  - NEVER use `@ts-expect-error` or `@ts-ignore` directives.
  - NO explicit `extends` tautologies (`interface A extends B` extending `B`).
  - NO member declaration tautologies restating explicit property/method
    types.
  - NO tests for built-in TypeScript behavior (`for..of`, `[...x]`).

## 7. Execution Order and Output Format

### Execution Order

1. Verify all Blocking Stop Conditions (Section 4).

2. Normalize package configuration (`package.rules.md`), file names (including
   matching `*.spec.ts` / `*.test.ts` names to their target entities per
   `tests.rules.md`), remove intermediate `src/**/index.ts` files, and rewrite
   imports to direct file paths (`ts-files.rules.md`).

3. Ensure root `src/index.ts` includes a top-level `@packageDocumentation`
   comment and exports all `@public` and `_`-prefixed `@internal` entities
   with separate type and value export blocks (`ts-files.rules.md`).

4. Document leaf entities first and proceed bottom-up through the dependency
   graph (`docs.rules.md`).

5. Proofread existing comments without rewriting compliant prose.

### Output Format

1. A structured **Report** section containing three subsections (`None` if
   empty):

   - **Stop Conditions:** triggered blocking rules.

   - **Notes:** potential logic bugs, comment improvements, and edge cases.

   - **Non-Obvious Outputs:** `console.log` examples requiring manual output
     verification.
