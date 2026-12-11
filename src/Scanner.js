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

  nextToken() {
    const ch = this.peek();

    if (/[0-9]/.test(ch)) {
      this.advance();
      return ch;
    }

    switch (ch) {
      case "+":
      case "-":
        this.advance();
        return ch;
      default:
        break;
    }

    return "\0";
  }
}

module.exports = Scanner;
