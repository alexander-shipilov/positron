import type { CodePoint } from "@positron/unicode";

export type Input<
  THead extends readonly CodePoint[] = readonly [],
  TTail extends readonly CodePoint[] = readonly CodePoint[],
> = readonly [...THead, ...TTail];
