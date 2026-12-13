import type { SpecIndexer } from "./@x/spec-model";

export type IndexerFactory<TKey extends PropertyKey> = <T extends TKey>(
  key: T,
) => SpecIndexer;
