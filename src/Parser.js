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
    this.statements();
  }

  statements() {
    while (this.currentToken.type !== TokenType.EOF) {
      this.statement();
    }
  }

  statement() {
    if (this.currentToken.type === TokenType.PRINT) {
      this.printStatement();
    } else if (this.currentToken.type === TokenType.LET) {
      this.letStatement();
    } else {
      throw new Error("syntax error");
    }
  }

  printStatement() {
    this.match(TokenType.PRINT);
    this.expr();
    console.log("print");
    this.match(TokenType.SEMICOLON);
  }

  letStatement() {
    this.match(TokenType.LET);
    const id = this.currentToken.lexeme;
    this.match(TokenType.IDENT);
    this.match(TokenType.EQ);
    this.expr();
    console.log("pop " + id);
    this.match(TokenType.SEMICOLON);
  }

  expr() {
    this.term();
    this.oper();
  }

  term() {
    if (this.currentToken.type === TokenType.NUMBER) {
      this.number();
    } else if (this.currentToken.type === TokenType.IDENT) {
      console.log("push " + this.currentToken.lexeme);
      this.match(TokenType.IDENT);
    } else {
      throw new Error("syntax error");
    }
  }

  number() {
    console.log("push " + this.currentToken.lexeme);
    this.match(TokenType.NUMBER);
  }

  oper() {
    if (this.currentToken.type === TokenType.PLUS) {
      this.match(TokenType.PLUS);
      this.term();
      console.log("add");
      this.oper();
    } else if (this.currentToken.type === TokenType.MINUS) {
      this.match(TokenType.MINUS);
      this.term();
      console.log("sub");
      this.oper();
    }
  }
}

module.exports = Parser;
