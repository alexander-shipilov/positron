# TypeScript File Structure and Naming Rules

## 1. One Exported Entity per File

- Each source file in `src/` MUST contain at most one exported entity
  (`export`).

- **Exceptions:**

  - The root package entry point `src/index.ts` re-exports all public and
    cross-package internal entities.

  - A single file MAY export multiple entities that share the exact same base
    name across different declaration spaces (value space and type space),
    such as `export type Foo` and `export const FOO` in `foo.ts`.

  - Overloaded function declarations (`export function parse(...)`) MAY share
    a single file.

  - Test and fixture files inside `__tests__/` and `__fixtures__/` MAY export
    multiple helpers or fixtures.

  - Cross-package adapter files inside `@x/` (e.g., `src/@x/css.ts`) MAY
    re-export multiple types and values from external workspace packages.

- A file MAY contain any number of non-exported (local) entities.

- Subdirectories inside `src/` MAY be used freely to group related files by
  domain (e.g., `src/stream/`, `src/input-stream/`).

## 2. File Naming (`kebab-case`)

File names MUST be derived from the primary exported entity name in
`kebab-case`:

- A contiguous sequence of uppercase letters is treated as a single word,
  except for the last uppercase letter if it is followed by a lowercase
  letter.

- Underscores (`_`) MUST be replaced with hyphens (`-`); existing hyphens
  are preserved.

- Square brackets (`[...]`) MAY be used in test and fixture file names as a
  placeholder for a group of entities so they are not confused with tests of a
  specific entity (e.g., `is-[type].spec.ts`, `is-[typed]-number.fixtures.ts`).

| Entity Name | File Name |
| :--- | :--- |
| `FooBar` | `foo-bar.ts` |
| `fooBar` | `foo-bar.ts` |
| `_fooBar` | `-foo-bar.ts` |
| `FOO_BAR` | `foo-bar.ts` |
| `_FOO_BAR` | `-foo-bar.ts` |
| `_BAR` | `-bar.ts` |
| `DomParser` | `dom-parser.ts` |
| `AvlTreeNode` | `avl-tree-node.ts` |
| `parseXml` | `parse-xml.ts` |

## 3. Prohibition of Intermediate Barrel Files and Direct Imports

- A package MUST have **exactly one** index file: the root `src/index.ts`.

- Intermediate barrel files in subdirectories (`src/**/index.ts`) are
  prohibited.

- All internal imports across source and test files MUST specify the direct
  relative path to the target file rather than a directory path:

  - *Incorrect:* `import { StreamObject } from "../stream";`

  - *Correct:* `import { StreamObject } from "../stream/stream-object";`

## 4. Root `src/index.ts` Entry Point Rules

- The root `src/index.ts` MUST begin with a `@packageDocumentation` TSDoc
  block.

- It MUST export every `@public` entity (without `_` prefix) and every
  cross-package `@internal` entity prefixed with `_`, while excluding
  package-private `@internal` entities without `_`:

  | Release Tag | `_` Prefix | Exported in `src/index.ts` | Visibility |
  | :--- | :--- | :--- | :--- |
  | `@public` | No | **Yes** | Public package API. |
  | `@internal` | **Yes** (`_Foo`) | **Yes** | Internal cross-package API. |
  | `@internal` | No (`Foo`) | **No** | Package-private (direct imports). |

- Type exports (`export type`) and runtime value exports (`export`) MUST be
  separated into distinct export statements, ordered according to the project
  ESLint configuration.
