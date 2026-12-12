const { test } = require("node:test");
const assert = require("node:assert");
const Parser = require("../src/Parser");

function translate(input) {
  const p = new Parser(input);
  p.parse();
  return p.output().split("\n");
}

test("let com soma e subtração", () => {
  assert.deepStrictEqual(translate("let a = 42 + 5 - 8;"), [
    "push 42",
    "push 5",
    "add",
    "push 8",
    "sub",
    "pop a",
  ]);
});

test("exemplo do enunciado: let a = 42 + 5; print a + 6;", () => {
  assert.deepStrictEqual(translate("let a = 42 + 5; print a + 6;"), [
    "push 42",
    "push 5",
    "add",
    "pop a",
    "push a",
    "push 6",
    "add",
    "print",
  ]);
});

test("vários comandos com espaços e quebras de linha", () => {
  const input = `
    let a = 42 + 5 - 8;
    let b = 56 + 8;
    print a + b + 6;
  `;
  assert.deepStrictEqual(translate(input), [
    "push 42", "push 5", "add", "push 8", "sub", "pop a",
    "push 56", "push 8", "add", "pop b",
    "push a", "push b", "add", "push 6", "add", "print",
  ]);
});

test("* e / têm precedência sobre + e -", () => {
  assert.deepStrictEqual(translate("print 2 + 3 * 4;"), [
    "push 2",
    "push 3",
    "push 4",
    "mul",
    "add",
    "print",
  ]);
});

test("* e / associam à esquerda", () => {
  assert.deepStrictEqual(translate("print 8 / 2 * 3;"), [
    "push 8",
    "push 2",
    "div",
    "push 3",
    "mul",
    "print",
  ]);
});

test("entrada vazia não gera comandos", () => {
  assert.deepStrictEqual(translate("   "), [""]);
});

test("operadores seguidos geram erro sintático", () => {
  assert.throws(() => translate("print 45 + + - 876;"), /syntax error/);
});

test("falta de ponto e vírgula gera erro sintático", () => {
  assert.throws(() => translate("let a = 1"), /syntax error/);
});

test("comando que não começa com let ou print gera erro sintático", () => {
  assert.throws(() => translate("a = 1;"), /syntax error/);
});
