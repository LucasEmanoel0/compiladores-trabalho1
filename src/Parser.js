const Scanner = require("./Scanner");
const TokenType = require("./TokenType");

class Parser {
  constructor(input) {
    this.scan = new Scanner(input);
    this.currentToken = this.scan.nextToken();
    this.lines = [];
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

  emit(command) {
    this.lines.push(command);
  }

  output() {
    return this.lines.join("\n");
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
    this.emit("print");
    this.match(TokenType.SEMICOLON);
  }

  letStatement() {
    this.match(TokenType.LET);
    const id = this.currentToken.lexeme;
    this.match(TokenType.IDENT);
    this.match(TokenType.EQ);
    this.expr();
    this.emit("pop " + id);
    this.match(TokenType.SEMICOLON);
  }

  expr() {
    this.term();
    this.oper();
  }

  term() {
    this.factor();
    this.mulOper();
  }

  mulOper() {
    if (this.currentToken.type === TokenType.MULT) {
      this.match(TokenType.MULT);
      this.factor();
      this.emit("mul");
      this.mulOper();
    } else if (this.currentToken.type === TokenType.DIV) {
      this.match(TokenType.DIV);
      this.factor();
      this.emit("div");
      this.mulOper();
    }
  }

  factor() {
    if (this.currentToken.type === TokenType.NUMBER) {
      this.number();
    } else if (this.currentToken.type === TokenType.IDENT) {
      this.emit("push " + this.currentToken.lexeme);
      this.match(TokenType.IDENT);
    } else {
      throw new Error("syntax error");
    }
  }

  number() {
    this.emit("push " + this.currentToken.lexeme);
    this.match(TokenType.NUMBER);
  }

  oper() {
    if (this.currentToken.type === TokenType.PLUS) {
      this.match(TokenType.PLUS);
      this.term();
      this.emit("add");
      this.oper();
    } else if (this.currentToken.type === TokenType.MINUS) {
      this.match(TokenType.MINUS);
      this.term();
      this.emit("sub");
      this.oper();
    }
  }
}

module.exports = Parser;
