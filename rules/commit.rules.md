# Commit Message Rules

## 1. Format

All commit messages MUST conform to the Conventional Commits specification:

```text
<type>(<scope>): <subject>

<body>
```

- `<type>` MUST be one of the allowed commit types (Section 2).
- `<scope>` is REQUIRED for package- or domain-specific changes and MUST match
  the unscoped package name (e.g., `stream`, `css-numeric`), domain directory
  (e.g., `unicode`, `rules`, `docs`), or comma-separated list of affected
  scopes (e.g., `rules,eslint-config`). Omit `<scope>` only for global
  monorepo changes affecting the root configuration.
- `<subject>` MUST be written in English, lowercase, imperative mood (e.g.,
  `add`, `fix`, `update`, `refactor`, `remove`), without a trailing period.
  The header line (`<type>(<scope>): <subject>`) SHOULD stay within
  **80 characters** so it renders cleanly in `git log` and `CHANGELOG.md`.

## 2. Allowed Types

- `feat` — new public feature, package, type, class, or method.
- `fix` — bug fix in runtime behavior, types, or build configuration.
- `refactor` — internal code or package restructuring without changing public
  behavior.
- `docs` — documentation updates (`README.md`, TSDoc comments, `rules/`).
- `test` — adding or updating specifications (`*.spec.ts`) or unit/regression
  tests (`*.test.ts`).
- `chore` — build rig, linter, dependency, or monorepo tooling maintenance.

## 3. Body Guidelines

- Separate the header from the body with a single blank line.
- Use a bulleted list (`- ...`) where each bullet describes a single cohesive
  change in imperative mood ending with a period.
- Wrap body lines at **80 characters**.
- Omit the body only for trivial single-file changes fully described by the
  header.
