const Token = require("./Token");
const TokenType = require("./TokenType");

const keywords = new Map([
  ["let", TokenType.LET],
  ["print", TokenType.PRINT],
]);

function isDigit(c) {
  return c >= "0" && c <= "9";
}

function isAlpha(c) {
  return (c >= "a" && c <= "z") || (c >= "A" && c <= "Z") || c === "_";
}

function isAlphaNumeric(c) {
  return isAlpha(c) || isDigit(c);
}

class Scanner {
  constructor(input) {
    this.input = input;
    this.current = 0;
  }

  peek() {
    if (this.current < this.input.length) return this.input[this.current];
    return "\0";
  }

  advance() {
    const ch = this.peek();
    if (ch !== "\0") {
      this.current++;
    }
  }

  skipWhitespace() {
    let ch = this.peek();
    while (ch === " " || ch === "\r" || ch === "\t" || ch === "\n") {
      this.advance();
      ch = this.peek();
    }
  }

  number() {
    const start = this.current;
    while (isDigit(this.peek())) {
      this.advance();
    }
    const n = this.input.substring(start, this.current);
    return new Token(TokenType.NUMBER, n);
  }

  identifier() {
    const start = this.current;
    while (isAlphaNumeric(this.peek())) this.advance();

    const id = this.input.substring(start, this.current);
    const type = keywords.get(id) ?? TokenType.IDENT;
    return new Token(type, id);
  }

  nextToken() {
    this.skipWhitespace();

    const ch = this.peek();

    if (isAlpha(ch)) {
      return this.identifier();
    }

    if (ch === "0") {
      this.advance();
      return new Token(TokenType.NUMBER, ch);
    } else if (isDigit(ch)) {
      return this.number();
    }

    switch (ch) {
      case "+":
        this.advance();
        return new Token(TokenType.PLUS, "+");
      case "-":
        this.advance();
        return new Token(TokenType.MINUS, "-");
      case "*":
        this.advance();
        return new Token(TokenType.MULT, "*");
      case "/":
        this.advance();
        return new Token(TokenType.DIV, "/");
      case "=":
        this.advance();
        return new Token(TokenType.EQ, "=");
      case ";":
        this.advance();
        return new Token(TokenType.SEMICOLON, ";");
      case "\0":
        return new Token(TokenType.EOF, "EOF");
      default:
        throw new Error("lexical error at " + ch);
    }
  }
}

module.exports = Scanner;
