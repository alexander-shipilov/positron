import type { Buffer } from "@positron/data-structures";

const LENGTH_SHIFT = 27;
const LENGTH_MASK = 0b1111;
const LENGTH_NEXT = LENGTH_MASK + 1;
const LENGTH_1 = 1 << LENGTH_SHIFT;

/**
 * The {@link TokenBuffer} class encodes single-element tokens and
 * variable-length symbol sequences into an {@link Buffer}.
 *
 * @typeParam TToken - The branded numeric type representing a token header
 * element.
 *
 * @typeParam TSymbol - The branded numeric type representing a continuation
 * symbol element.
 *
 * @public
 */
export class TokenBuffer<TToken extends number = number> {
  readonly #buffer: Buffer<number>;
  #sequence: number = -1;

  /**
   * The {@link TokenBuffer} constructor wraps the provided {@link Buffer}
   * implementation for token encoding.
   *
   * @param buffer - The underlying {@link Buffer} used to store packed
   * tokens.
   */
  public constructor(buffer: Buffer<TToken>) {
    this.#buffer = buffer;
  }

  /**
   * The {@link TokenBuffer.endSequence} method finalizes the active sequence
   * by writing its total length into its starting element.
   */
  public endSequence(): void {
    if (this.#sequence !== -1) {
      this.writeLength(this.#sequence, this.#buffer.size - this.#sequence);
      this.#sequence = -1;
    }
  }

  /**
   * The {@link TokenBuffer.startSequence} method closes any active sequence
   * and begins a new multi-element sequence with the specified initial token.
   *
   * @param value - The packed 32-bit value for the first element of the
   * sequence.
   */
  public startSequence(value: TToken): void {
    this.endSequence();
    this.#sequence = this.#buffer.write(value);
  }

  /**
   * The {@link TokenBuffer.writeSingle} method closes any active sequence and
   * writes a standalone single-element token with length `1`.
   *
   * @param value - The packed 32-bit token value without length bits set.
   */
  public writeSingle(value: TToken): void {
    this.#buffer.write(value | LENGTH_1);
  }

  protected readLength(start: number): number {
    let part = this.readLengthPart(start);
    let length = part & LENGTH_MASK;
    let index = start;
    let shift = 0;

    while (part >= LENGTH_NEXT) {
      part = this.readLengthPart(++index);
      length |= (part & LENGTH_MASK) << (shift += 4);
    }

    return length >>> 0;
  }

  protected readLengthPart(index: number): number {
    return this.#buffer.read(index) >>> LENGTH_SHIFT;
  }

  /**
   * The {@link TokenBuffer.write} method appends a continuation symbol
   * element to the current sequence.
   *
   * @param value - The 32-bit unsigned integer value to write.
   */
  protected write(value: TToken): void {
    this.#buffer.write(value);
  }

  protected writeLength(start: number, length: number): void {
    let index = start;

    while (length >= LENGTH_NEXT) {
      this.writeLengthPart(index++, LENGTH_NEXT | (length & LENGTH_MASK));
      length = length >>> 4;
    }

    this.writeLengthPart(index, length);
  }

  protected writeLengthPart(index: number, part: number): void {
    this.#buffer.update(
      index,
      this.#buffer.read(index) | (part << LENGTH_SHIFT),
    );
  }
}
