import { TokenTypes } from "./token_types";

export class Token {
  constructor(public type: TokenTypes, public literal?: String) {}
}
