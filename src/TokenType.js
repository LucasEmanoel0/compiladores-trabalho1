const TokenType = Object.freeze({
  PLUS: "PLUS",
  MINUS: "MINUS",
  EQ: "EQ",
  SEMICOLON: "SEMICOLON",

  NUMBER: "NUMBER",
  IDENT: "IDENT",

  LET: "LET",

  EOF: "EOF",
});

module.exports = TokenType;
