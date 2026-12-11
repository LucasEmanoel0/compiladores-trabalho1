const Scanner = require("./Scanner");

class Parser {
  constructor(input) {
    this.scan = new Scanner(input);
    this.currentToken = this.scan.nextToken();
  }

  nextToken() {
    this.currentToken = this.scan.nextToken();
  }

  match(t) {
    if (this.currentToken === t) {
      this.nextToken();
    } else {
      throw new Error("syntax error");
    }
  }

  parse() {
    this.expr();
  }

  expr() {
    this.digit();
    this.oper();
  }

  digit() {
    if (/[0-9]/.test(this.currentToken)) {
      console.log("push " + this.currentToken);
      this.match(this.currentToken);
    } else {
      throw new Error("syntax error");
    }
  }

  oper() {
    if (this.currentToken === "+") {
      this.match("+");
      this.digit();
      console.log("add");
      this.oper();
    } else if (this.currentToken === "-") {
      this.match("-");
      this.digit();
      console.log("sub");
      this.oper();
    }
  }
}

module.exports = Parser;
