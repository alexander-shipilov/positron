import { CODE_POINT_LIMIT } from "@positron/unicode";

import type { UnicodeRange } from "../@x/unicode-classifier";
import { UnicodeClassifier } from "../@x/unicode-classifier";

/**
 * A code point between U+0030 DIGIT ZERO (0) and U+0039 DIGIT NINE (9)
 * inclusive.
 *
 * @internal
 */
const DIGIT: UnicodeRange[] = [
  [0x0030, 0x0039], //
];

/**
 * A digit, or a code point between U+0041 LATIN CAPITAL LETTER A (A) and
 * U+0046 LATIN CAPITAL LETTER F (F) inclusive, or a code point between U+0061
 * LATIN SMALL LETTER A (a) and U+0066 LATIN SMALL LETTER F (f) inclusive.
 *
 * @internal
 */
const HEX_DIGIT: UnicodeRange[] = [
  ...DIGIT,
  [0x0041, 0x0046],
  [0x0061, 0x0066],
];

/**
 * A code point between U+0041 LATIN CAPITAL LETTER A (A) and U+005A LATIN
 * CAPITAL LETTER Z (Z) inclusive.
 *
 * @internal
 */
const UPPERCASE_LETTER: UnicodeRange[] = [
  [0x0041, 0x005a], //
];

/**
 * A code point between U+0061 LATIN SMALL LETTER A (a) and U+007A LATIN SMALL
 * LETTER Z (z) inclusive.
 *
 * @internal
 */
const LOWERCASE_LETTER: UnicodeRange[] = [
  [0x0061, 0x007a], //
];

/**
 * An uppercase letter or a lowercase letter.
 *
 * @internal
 */
const LETTER: UnicodeRange[] = [
  ...UPPERCASE_LETTER, //
  ...LOWERCASE_LETTER,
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
const IDENT_NON_ASCII: UnicodeRange[] = [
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
const IDENT_START: UnicodeRange[] = [
  ...LETTER, //
  ...IDENT_NON_ASCII,
  0x005f,
];

/**
 * An ident-start code point, a digit, or U+002D HYPHEN-MINUS (-).
 *
 * @internal
 */
const IDENT: UnicodeRange[] = [
  ...IDENT_START, //
  ...DIGIT,
  0x002d,
];

/**
 * A code point between U+0000 NULL and U+0008 BACKSPACE inclusive, or
 * U+000B LINE TABULATION, or a code point between U+000E SHIFT OUT and U+001F
 * INFORMATION SEPARATOR ONE inclusive, or U+007F DELETE.
 *
 * @internal
 */
const NON_PRINTABLE: UnicodeRange[] = [
  [0x0000, 0x0008],
  0x000b,
  [0x000e, 0x001f],
  0x007f,
];

/**
 * U+000A LINE FEED. Note that U+000D CARRIAGE RETURN and U+000C FORM FEED are
 * not included in this definition, as they are converted to U+000A LINE FEED
 * during preprocessing.
 *
 * @internal
 */
const NEWLINE: UnicodeRange[] = [
  0x000a, //
];

/**
 * A newline, U+0009 CHARACTER TABULATION, or U+0020 SPACE.
 *
 * @internal
 */
const WHITESPACE: UnicodeRange[] = [
  ...NEWLINE, //
  0x0009,
  0x0020,
];

/**
 * U+002B PLUS SIGN, U+002D HYPHEN-MINUS, or U+002E FULL STOP
 *
 * @internal
 */
const NUMERIC_START: UnicodeRange[] = [
  0x002b, //
  0x002d,
  0x002e,
];

type Class =
  | "Digit"
  | "HexDigit"
  | "Ident"
  | "IdentStart"
  | "Letter"
  | "LowercaseLetter"
  | "Newline"
  | "NonAsciiIdent"
  | "NonPrintable"
  | "NumericStart"
  | "UppercaseLetter"
  | "Whitespace";

const CLASS: Readonly<{ [Key in Class]: Key }> = Object.freeze({
  Digit: "Digit",
  HexDigit: "HexDigit",
  Ident: "Ident",
  IdentStart: "IdentStart",
  Letter: "Letter",
  LowercaseLetter: "LowercaseLetter",
  Newline: "Newline",
  NonAsciiIdent: "NonAsciiIdent",
  NonPrintable: "NonPrintable",
  NumericStart: "NumericStart",
  UppercaseLetter: "UppercaseLetter",
  Whitespace: "Whitespace",
});

export const Classifier = new UnicodeClassifier(
  new Map<Class, UnicodeRange[]>([
    [CLASS.Digit, DIGIT],
    [CLASS.HexDigit, HEX_DIGIT],
    [CLASS.Ident, IDENT],
    [CLASS.IdentStart, IDENT_START],
    [CLASS.Letter, LETTER],
    [CLASS.LowercaseLetter, LOWERCASE_LETTER],
    [CLASS.Newline, NEWLINE],
    [CLASS.NonAsciiIdent, IDENT_NON_ASCII],
    [CLASS.NonPrintable, NON_PRINTABLE],
    [CLASS.NumericStart, NUMERIC_START],
    [CLASS.UppercaseLetter, UPPERCASE_LETTER],
    [CLASS.Whitespace, WHITESPACE],
  ]),
);
