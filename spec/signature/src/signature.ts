import type { SpecEntity, SpecInterface } from "./@x/spec-model";
import type { SignatureIndexer } from "./signature-indexer";

export class Signature implements SignatureIndexer {
  public static readonly call = Symbol("call");

  public static readonly new = Symbol("new");

  public static readonly number = Symbol("number");

  public static readonly string = Symbol("string");

  public static readonly symbol = Symbol("symbol");

  public static readonly this = Symbol("this");

  readonly [key: PropertyKey]: SpecEntity;

  declare protected readonly [Signature.this]: SpecInterface;

  public constructor($this: SpecInterface) {
    this[Signature.this] = $this;
  }
}
