import { TokenTypes } from "./token_types";

const KEYWORDS: Record<string, TokenTypes> = {
  fn: TokenTypes.KwFunction,
  let: TokenTypes.KwLet,
};

export function LookUpIdentifier(literal: string) {
  return KEYWORDS[literal] ?? TokenTypes.Identifier;
}
