import { LookUpIdentifier } from "./keywords";
import { Token } from "./token";
import { TokenTypes } from "./token_types";
import { isDigit, isIdentifier, isLetter } from "./utils";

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

  private peekChar() {
    if (this.readPosition >= this.input.length) {
      return "\0";
    } else {
      return this.input[this.readPosition];
    }
  }

  private newTowCharToken(
    expectedChar: String,
    ifTrue: TokenTypes,
    ifFalse: TokenTypes
  ) {
    let result;
    if (this.peekChar() === expectedChar) {
      this.readNextChar();
      result = new Token(ifTrue);
    } else {
      result = new Token(ifFalse);
    }
    return result;
  }

  public getNextToken() {
    let token: Token;

    this.skipWhitespace();

    switch (this.currentChar) {
      case "=":
        token = this.newTowCharToken("=", TokenTypes.Equal, TokenTypes.Assign);
        break;
      case "+":
        token = new Token(TokenTypes.Plus);
        break;
      case "-":
        token = new Token(TokenTypes.Minus);
        break;
      case "!":
        token = this.newTowCharToken("=", TokenTypes.NotEqual, TokenTypes.Bang);
        break;
      case "*":
        token = new Token(TokenTypes.Asterisk);
        break;
      case "/":
        token = new Token(TokenTypes.Slash);
        break;
      case "<":
        token = new Token(TokenTypes.LessThan);
        break;
      case ">":
        token = new Token(TokenTypes.GreaterThan);
        break;

      case ",":
        token = new Token(TokenTypes.Comma);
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
        /**Identifier */
        if (isLetter(this.currentChar)) {
          const identifier = this.readIdentifier();
          const tokenType = LookUpIdentifier(identifier);
          if (tokenType === TokenTypes.Identifier) {
            token = new Token(TokenTypes.Identifier, identifier);
          } else {
            token = new Token(tokenType);
          }
          return token;
        } else if (isDigit(this.currentChar)) {
          /**Integer */
          const integerConst = this.readInteger();
          token = new Token(TokenTypes.Integer, integerConst);

          return token;
        } else {
          /**Error */
          token = new Token(TokenTypes.Illegal);
        }
        break;
    }
    this.readNextChar();
    return token;
  }

  public *getTokens() {
    let tok: Token;
    do {
      tok = this.getNextToken();
      yield tok;
    } while (tok.type !== TokenTypes.Eof);
  }
}
