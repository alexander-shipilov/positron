# `@positron/css-syntax-spec`

CSS Syntax Module Level 3 token, AST node, stream, and parser contracts.

## Overview

- **`InputStream`** — preprocessed Unicode `CodePoint` stream tracking `line`,
  `column`, and `index`.
- **`Token` & `Token`** — bit-shifted token discriminants and discriminated
  union types for all CSS Syntax Module Level 3 tokens.
- **`TokenStream` & `TokenFactory`** — lookahead token stream with
  mark-and-rewind (`pushMark`, `popMark`, `discardMark`) and `discard`.
- **`Node` & `NodeKind`** — materialized AST node contracts (`AtRuleNode`,
  `QualifiedRuleNode`, `DeclarationNode`, `FunctionNode`, `SimpleBlockNode`,
  and preserved token nodes).
- **`Parser` & `SyntaxStream`** — CSS Syntax Module Level 3 entry points and
  recoverable `ParserError` contracts.
