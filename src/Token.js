class Token {
  constructor(type, lexeme) {
    this.type = type;
    this.lexeme = lexeme;
  }

  toString() {
    return "<" + this.type + ">" + this.lexeme + "</" + this.type + ">";
  }
}

module.exports = Token;
