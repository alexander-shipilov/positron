/**
 * The {@link KIND_LABELS} constant maps `@microsoft/api-extractor-model`
 * item kinds to human-readable Docusaurus sidebar category titles.
 *
 * @internal
 */
export const KIND_LABELS: Readonly<Record<string, string>> = Object.freeze({
  Class: "Classes",
  Enum: "Enumerations",
  Function: "Functions",
  Interface: "Interfaces",
  Namespace: "Namespaces",
  TypeAlias: "Type Aliases",
  Variable: "Variables",
});
