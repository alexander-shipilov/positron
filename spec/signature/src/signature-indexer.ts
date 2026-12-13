import type { Entity } from "@positron/spec-model";

export interface SignatureIndexer {
  [key: PropertyKey]: Entity;
}
