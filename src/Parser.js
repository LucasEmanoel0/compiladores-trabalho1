const Scanner = require("./Scanner");
const TokenType = require("./TokenType");

class Parser {
  constructor(input) {
    this.scan = new Scanner(input);
    this.currentToken = this.scan.nextToken();
  }

  nextToken() {
    this.currentToken = this.scan.nextToken();
  }

  match(t) {
    if (this.currentToken.type === t) {
      this.nextToken();
    } else {
      throw new Error("syntax error");
    }
  }

  parse() {
    this.expr();
  }

  expr() {
    this.number();
    this.oper();
  }

  number() {
    console.log("push " + this.currentToken.lexeme);
    this.match(TokenType.NUMBER);
  }

  oper() {
    if (this.currentToken.type === TokenType.PLUS) {
      this.match(TokenType.PLUS);
      this.number();
      console.log("add");
      this.oper();
    } else if (this.currentToken.type === TokenType.MINUS) {
      this.match(TokenType.MINUS);
      this.number();
      console.log("sub");
      this.oper();
    }
  }
}

module.exports = Parser;
