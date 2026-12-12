const CommandType = Object.freeze({
  ADD: "ADD",
  SUB: "SUB",
  MUL: "MUL",
  DIV: "DIV",
  PUSH: "PUSH",
  POP: "POP",
  PRINT: "PRINT",
});

class Command {
  constructor(parts) {
    const type = parts[0].toUpperCase();
    if (!Object.hasOwn(CommandType, type)) {
      throw new Error("comando desconhecido: " + parts[0]);
    }
    this.type = type;
    this.arg = parts.length > 1 ? parts[1] : "";
  }

  toString() {
    return this.type + " " + this.arg;
  }
}

class Interpretador {
  constructor(input, print = console.log) {
    this.commands = input
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter((s) => s !== "" && !s.startsWith("//"))
      .map((s) => s.split(/\s+/));
    this.stack = [];
    this.variables = new Map();
    this.print = print;
  }

  hasMoreCommands() {
    return this.commands.length !== 0;
  }

  nextCommand() {
    return new Command(this.commands.shift());
  }

  pop() {
    if (this.stack.length === 0) throw new Error("pilha vazia");
    return this.stack.pop();
  }

  run() {
    while (this.hasMoreCommands()) {
      const command = this.nextCommand();
      switch (command.type) {
        case CommandType.ADD: {
          const arg2 = this.pop();
          const arg1 = this.pop();
          this.stack.push(arg1 + arg2);
          break;
        }
        case CommandType.SUB: {
          const arg2 = this.pop();
          const arg1 = this.pop();
          this.stack.push(arg1 - arg2);
          break;
        }
        case CommandType.MUL: {
          const arg2 = this.pop();
          const arg1 = this.pop();
          this.stack.push(arg1 * arg2);
          break;
        }
        case CommandType.DIV: {
          const arg2 = this.pop();
          const arg1 = this.pop();
          if (arg2 === 0) throw new Error("divisão por zero");
          this.stack.push(Math.trunc(arg1 / arg2));
          break;
        }
        case CommandType.PUSH: {
          if (this.variables.has(command.arg)) {
            this.stack.push(this.variables.get(command.arg));
          } else if (/^\d+$/.test(command.arg)) {
            this.stack.push(parseInt(command.arg, 10));
          } else {
            throw new Error("variável não definida: " + command.arg);
          }
          break;
        }
        case CommandType.POP:
          this.variables.set(command.arg, this.pop());
          break;
        case CommandType.PRINT:
          this.print(this.pop());
          break;
      }
    }
  }
}

module.exports = Interpretador;
