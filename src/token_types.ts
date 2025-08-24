export enum TokenTypes {
  Illegal,
  Eof,

  Identifier,
  Integer,

  Assign, //=
  Plus, //+
  Minus, // -
  Bang, // !
  Asterisk, // *
  Slash, // /
  LessThan, // <
  GreaterThan, // >

  Equal, // ==
  NotEqual, // !=

  Comma, //,
  Semicolon, //;

  LParen, //(
  RParen, //)
  LBrace, //{
  RBrace, //}

  KwFunction, //function
  KwLet, // let
  KwTrue, // true
  KwFalse, // false
  KwIf, // if
  KwElse, // else
  KwReturn, // return
}
