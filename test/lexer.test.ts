import { Lexer } from "../src/lexer";
import { Token } from "../src/token";
import { TokenTypes } from "../src/token_types";

describe("testing lexer", () => {
  it.skip("single char tokens", () => {
    const lexer = new Lexer("+=(){},;");
    let tokens = Array.from(lexer.getTokens());

    expect(tokens).toEqual([
      new Token(TokenTypes.Plus),
      new Token(TokenTypes.Assign),
      new Token(TokenTypes.LParen),
      new Token(TokenTypes.RParen),
      new Token(TokenTypes.LBrace),
      new Token(TokenTypes.RBrace),
      new Token(TokenTypes.Comma),
      new Token(TokenTypes.Semicolon),
      new Token(TokenTypes.Eof),
    ]);
  });

  it("multiply-char tokens", () => {
    const lexer = new Lexer("AAA   BB  123 456");
    let tokens = Array.from(lexer.getTokens());

    expect(tokens).toEqual([
      new Token(TokenTypes.Identifier, "AAA"),
      new Token(TokenTypes.Identifier, "BB"),
      new Token(TokenTypes.Integer, "123"),
      new Token(TokenTypes.Integer, "456"),
      new Token(TokenTypes.Eof),
    ]);
  });
});
