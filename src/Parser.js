class Parser {
  constructor(input) {
    this.input = input;
    this.current = 0;
  }

  parse() {
    this.expr();
  }

  peek() {
    if (this.current < this.input.length) return this.input[this.current];
    return "\0";
  }

  match(c) {
    if (c === this.peek()) {
      this.current++;
    } else {
      throw new Error("syntax error");
    }
  }

  expr() {
    this.digit();
    this.oper();
  }

  digit() {
    if (/[0-9]/.test(this.peek())) {
      console.log("push " + this.peek());
      this.match(this.peek());
    } else {
      throw new Error("syntax error");
    }
  }

  oper() {
    if (this.peek() === "+") {
      this.match("+");
      this.digit();
      console.log("add");
      this.oper();
    } else if (this.peek() === "-") {
      this.match("-");
      this.digit();
      console.log("sub");
      this.oper();
    }
  }
}

module.exports = Parser;
