import { CODE_POINT_LIMIT } from "@positron/unicode-code-point";

import type { CodePointRange } from "../code-point-range";
import type { CodePointRangeMap } from "../code-point-range-map";

const DIGIT: readonly CodePointRange[] = [[0x0030, 0x0039]];

const HEX_DIGIT: readonly CodePointRange[] = [
  ...DIGIT,
  [0x0041, 0x0046],
  [0x0061, 0x0066],
];

const UPPERCASE_LETTER: readonly CodePointRange[] = [[0x0041, 0x005a]];

const LOWERCASE_LETTER: readonly CodePointRange[] = [[0x0061, 0x007a]];

const LETTER: readonly CodePointRange[] = [
  ...UPPERCASE_LETTER,
  ...LOWERCASE_LETTER,
];

const NON_ASCII_IDENT: readonly CodePointRange[] = [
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

const IDENT_START: readonly CodePointRange[] = [
  ...LETTER,
  ...NON_ASCII_IDENT,
  0x005f,
];

const IDENT: readonly CodePointRange[] = [...IDENT_START, ...DIGIT, 0x002d];

const NON_PRINTABLE: readonly CodePointRange[] = [
  [0x0000, 0x0008],
  0x000b,
  [0x000e, 0x001f],
  0x007f,
];

const NEWLINE: readonly CodePointRange[] = [0x000a];

const WHITESPACE: readonly CodePointRange[] = [...NEWLINE, 0x0009, 0x0020];

export type CssCodePointCategory =
  | "Digit"
  | "HexDigit"
  | "Ident"
  | "IdentStart"
  | "Letter"
  | "LowercaseLetter"
  | "Newline"
  | "NonAsciiIdent"
  | "NonPrintable"
  | "UppercaseLetter"
  | "Whitespace";

export const CSS_CODE_POINT_RANGES: CodePointRangeMap<CssCodePointCategory> =
  new Map<CssCodePointCategory, readonly CodePointRange[]>([
    ["Digit", DIGIT],
    ["HexDigit", HEX_DIGIT],
    ["Ident", IDENT],
    ["IdentStart", IDENT_START],
    ["Letter", LETTER],
    ["LowercaseLetter", LOWERCASE_LETTER],
    ["Newline", NEWLINE],
    ["NonAsciiIdent", NON_ASCII_IDENT],
    ["NonPrintable", NON_PRINTABLE],
    ["UppercaseLetter", UPPERCASE_LETTER],
    ["Whitespace", WHITESPACE],
  ]);
