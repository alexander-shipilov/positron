import type { ClassifierRange } from "@positron/unicode";
import {
  BACKSPACE,
  CHARACTER_TABULATION,
  Classifier,
  CODE_POINT_LIMIT,
  DELETE,
  DIGIT_NINE,
  DIGIT_ZERO,
  FORM_FEED,
  HYPHEN_MINUS,
  INFORMATION_SEPARATOR_ONE,
  LATIN_CAPITAL_LETTER_A,
  LATIN_CAPITAL_LETTER_F,
  LATIN_CAPITAL_LETTER_Z,
  LATIN_SMALL_LETTER_A,
  LATIN_SMALL_LETTER_F,
  LATIN_SMALL_LETTER_Z,
  LINE_TABULATION,
  LOW_LINE,
  NULL,
  SHIFT_OUT,
  SPACE,
} from "@positron/unicode";

/**
 * A code point between U+0030 DIGIT ZERO (0) and U+0039 DIGIT NINE (9)
 * inclusive.
 *
 * @internal
 */
const DIGITS: ClassifierRange[] = [
  [DIGIT_ZERO, DIGIT_NINE], //
];

/**
 * A digit, or a code point between U+0041 LATIN CAPITAL LETTER A (A) and
 * U+0046 LATIN CAPITAL LETTER F (F) inclusive, or a code point between U+0061
 * LATIN SMALL LETTER A (a) and U+0066 LATIN SMALL LETTER F (f) inclusive.
 *
 * @internal
 */
const HEX_DIGITS: ClassifierRange[] = [
  ...DIGITS,
  [LATIN_CAPITAL_LETTER_A, LATIN_CAPITAL_LETTER_F],
  [LATIN_SMALL_LETTER_A, LATIN_SMALL_LETTER_F],
];

/**
 * A code point between U+0041 LATIN CAPITAL LETTER A (A) and U+005A LATIN
 * CAPITAL LETTER Z (Z) inclusive.
 *
 * @internal
 */
const LATIN_UPPERCASE_LETTERS: ClassifierRange[] = [
  [LATIN_CAPITAL_LETTER_A, LATIN_CAPITAL_LETTER_Z], //
];

/**
 * A code point between U+0061 LATIN SMALL LETTER A (a) and U+007A LATIN SMALL
 * LETTER Z (z) inclusive.
 *
 * @internal
 */
const LATIN_LOWERCASE_LETTERS: ClassifierRange[] = [
  [LATIN_SMALL_LETTER_A, LATIN_SMALL_LETTER_Z], //
];

/**
 * An uppercase letter or a lowercase letter.
 *
 * @internal
 */
const LATIN_LETTERS: ClassifierRange[] = [
  ...LATIN_UPPERCASE_LETTERS, //
  ...LATIN_LOWERCASE_LETTERS,
];

/**
 * U+00B7
 * between U+00C0 and U+00D6
 * between U+00D8 and U+00F6
 * between U+00F8 and U+037D
 * between U+037F and U+1FFF
 * U+200C
 * U+200D
 * U+203F
 * U+2040
 * between U+2070 and U+218F
 * between U+2C00 and U+2FEF
 * between U+3001 and U+D7FF
 * between U+F900 and U+FDCF
 * between U+FDF0 and U+FFFD
 * greater than or equal to U+10000
 *
 * All of these ranges are inclusive.
 *
 * @internal
 */
const IDENT_NON_ASCIIS: ClassifierRange[] = [
  0x00b7,
  [0x00c0, 0x00d6],
  [0x00d8, 0x00f6],
  [0x00f8, 0x037d],
  [0x037f, 0x1fff],
  0x200c,
  0x200d,
  0x203f,
  0x2040,
  [0x2070, 0x218f],
  [0x2c00, 0x2fef],
  [0x3001, 0xd7ff],
  [0xf900, 0xfdcf],
  [0xfdf0, 0xfffd],
  [0x10000, CODE_POINT_LIMIT - 1],
];

/**
 * A letter, a non-ASCII ident code point, or U+005F LOW LINE (_).
 *
 * @internal
 */
const IDENT_STARTS: ClassifierRange[] = [
  ...LATIN_LETTERS, //
  ...IDENT_NON_ASCIIS,
  LOW_LINE,
];

/**
 * An ident-start code point, a digit, or U+002D HYPHEN-MINUS (-).
 *
 * @internal
 */
const IDENTS: ClassifierRange[] = [
  ...IDENT_STARTS, //
  ...DIGITS,
  HYPHEN_MINUS,
];

/**
 * A code point between U+0000 NULL and U+0008 BACKSPACE inclusive, or
 * U+000B LINE TABULATION, or a code point between U+000E SHIFT OUT and U+001F
 * INFORMATION SEPARATOR ONE inclusive, or U+007F DELETE.
 *
 * @internal
 */
const NON_PRINTABLES: ClassifierRange[] = [
  [NULL, BACKSPACE],
  LINE_TABULATION,
  [SHIFT_OUT, INFORMATION_SEPARATOR_ONE],
  DELETE,
];

/**
 * U+000A LINE FEED. Note that U+000D CARRIAGE RETURN and U+000C FORM FEED are
 * not included in this definition, as they are converted to U+000A LINE FEED
 * during preprocessing.
 *
 * @internal
 */
const NEWLINES: ClassifierRange[] = [
  FORM_FEED, //
];

/**
 * A newline, U+0009 CHARACTER TABULATION, or U+0020 SPACE.
 *
 * @internal
 */
const WHITESPACES: ClassifierRange[] = [
  ...NEWLINES, //
  CHARACTER_TABULATION,
  SPACE,
];

type Class =
  | "DIGIT"
  | "HEX_DIGIT"
  | "IDENT_START"
  | "IDENT"
  | "NON_PRINTABLE"
  | "WHITESPACE";

export const classifier = new Classifier(
  new Map<Class, ClassifierRange[]>([
    ["DIGIT", DIGITS],
    ["HEX_DIGIT", HEX_DIGITS],
    ["IDENT", IDENTS],
    ["IDENT_START", IDENT_STARTS],
    ["NON_PRINTABLE", NON_PRINTABLES],
    ["WHITESPACE", WHITESPACES],
  ]),
);
