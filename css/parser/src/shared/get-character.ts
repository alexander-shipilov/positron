import type { CodePoint } from "@positron/unicode";

import { Character } from "../character/character";

const points: Character[] = [];

/**
 * @internal
 */
export function getCharacter(code: CodePoint): Character {
  return code < 0x80
    ? (points[code] ??= new Character(code))
    : new Character(code);
}
