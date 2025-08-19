import { LookUpIdentifier } from "./keywords";
import { Token } from "./token";
import { TokenTypes } from "./token_types";
import { isDigit, isIdentifier, isLitter } from "./utils";

export class Lexer {
  private position: number = 0;
  private readPosition: number = 0;
  private currentChar: string = "\0";

  constructor(private input: string) {
    this.readNextChar();
  }

  private readIdentifier() {
    let pos = this.position;
    while (isIdentifier(this.currentChar)) {
      this.readNextChar();
    }
    return this.input.slice(pos, this.position);
  }

  private readInteger() {
    let pos = this.position;
    while (isDigit(this.currentChar)) {
      this.readNextChar();
    }
    return this.input.slice(pos, this.position);
  }

  /**跳过空白字符 */
  private skipWhitespace() {
    while (/^\s$/.test(this.currentChar)) {
      this.readNextChar();
    }
  }

  /**读取下一个字符 */
  private readNextChar() {
    if (this.readPosition >= this.input.length) {
      this.currentChar = "\0";
    } else {
      this.currentChar = this.input[this.readPosition];
    }
    this.position = this.readPosition;
    this.readPosition++;
  }

  public getNextToken() {
    let token: Token;

    this.skipWhitespace();

    switch (this.currentChar) {
      case "=":
        token = new Token(TokenTypes.Assign);
        break;
      case ";":
        token = new Token(TokenTypes.Semicolon);
        break;
      case "(":
        token = new Token(TokenTypes.LParen);
        break;
      case ")":
        token = new Token(TokenTypes.RParen);
        break;
      case ",":
        token = new Token(TokenTypes.Comma);
        break;
      case "+":
        token = new Token(TokenTypes.Plus);
        break;
      case "{":
        token = new Token(TokenTypes.LBrace);
        break;
      case "}":
        token = new Token(TokenTypes.RBrace);
        break;
      case "\0":
        token = new Token(TokenTypes.Eof);
        break;

      default:
        if (isLitter(this.currentChar)) {
          const identifier = this.readIdentifier();
          const tokenType = LookUpIdentifier(identifier);
          if (tokenType === TokenTypes.Identifier) {
            token = new Token(TokenTypes.Identifier, identifier);
          } else {
            token = new Token(tokenType);
          }
          return token;
        } else if (isDigit(this.currentChar)) {
          const integerConst = this.readInteger();
          token = new Token(TokenTypes.Integer, integerConst);

          return token;
        } else {
          token = new Token(TokenTypes.Illegal);
        }
        break;
    }
    this.readNextChar();
    return token;
  }

  public *getTokens() {
    let tok: Token = this.getNextToken();
    yield tok;
    while (tok.type !== TokenTypes.Eof) {
      tok = this.getNextToken();
      yield tok;
    }
  }
}
