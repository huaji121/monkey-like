export enum TokenTypes {
  Illegal,
  Eof,

  Identifier,
  Integer,

  Assign, //=
  Plus, //+

  Comma, //,
  Semicolon, //;

  LParen, //(
  RParen, //)
  LBrace, //{
  RBrace, //}

  KwFunction, //function
  KwLet, // let
}
