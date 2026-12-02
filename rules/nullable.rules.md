# Nullable, Nullish, and Optional Terminology

## 1. Core Definitions

To maintain consistency with standard type-system semantics (such as excluding
both `null` and `undefined` under the concept of *non-nullable*), the following
terminology must be used across all code, comments, error messages, test
descriptions, and documentation:

| Term | Meaning | Opposite |
| :--- | :--- | :--- |
| **nullable** | May be `null` or `undefined` | **non-nullable** (neither `null` nor `undefined`) |
| **nullish** | May be `null` (excludes `undefined`) | **non-nullish** (not `null`) |
| **optional** | May be `undefined` (excludes `null`) | **non-optional** (not `undefined`) |
| **null-like** | Either `null` or `undefined` | — |

## 2. Usage Guidelines

- Use **nullable** / **non-nullable** when referring to values or constraints
  that include or exclude both `null` and `undefined`.
- Use **nullish** / **non-nullish** strictly when referring to `null`.
- Use **optional** / **non-optional** strictly when referring to `undefined`.
- Never use *nullish* as a synonym for *nullable* (`null` or `undefined`).
