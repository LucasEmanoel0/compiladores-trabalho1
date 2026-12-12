const TokenType = Object.freeze({
  PLUS: "PLUS",
  MINUS: "MINUS",
  MULT: "MULT",
  DIV: "DIV",
  EQ: "EQ",
  SEMICOLON: "SEMICOLON",

  NUMBER: "NUMBER",
  IDENT: "IDENT",

  LET: "LET",
  PRINT: "PRINT",

  EOF: "EOF",
});

module.exports = TokenType;
