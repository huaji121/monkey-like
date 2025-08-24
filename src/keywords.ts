import { TokenTypes } from "./token_types";

const KEYWORDS: Record<string, TokenTypes> = {
  fn: TokenTypes.KwFunction,
  let: TokenTypes.KwLet,
  true: TokenTypes.KwTrue,
  false: TokenTypes.KwFalse,
  if: TokenTypes.KwIf,
  else: TokenTypes.KwElse,
  return: TokenTypes.KwReturn,
};

export function LookUpIdentifier(literal: string) {
  return KEYWORDS[literal] ?? TokenTypes.Identifier;
}
