const TokenType = Object.freeze({
  PLUS: "PLUS",
  MINUS: "MINUS",
  EQ: "EQ",
  SEMICOLON: "SEMICOLON",

  NUMBER: "NUMBER",
  IDENT: "IDENT",

  LET: "LET",
  PRINT: "PRINT",

  EOF: "EOF",
});

module.exports = TokenType;
