const { test } = require("node:test");
const assert = require("node:assert");
const Parser = require("../src/Parser");
const Interpretador = require("../src/Interpretador");

function runCode(code) {
  const printed = [];
  new Interpretador(code, (v) => printed.push(v)).run();
  return printed;
}

function runSource(source) {
  const p = new Parser(source);
  p.parse();
  return runCode(p.output());
}

test("executa comandos pós-fixos direto", () => {
  assert.deepStrictEqual(
    runCode("push 10\npush 20\nadd\npop a\npush 45\npush a\nsub\nprint"),
    [15],
  );
});

test("ignora linhas vazias e comentários", () => {
  assert.deepStrictEqual(runCode("// teste\n\n  push 7  \n\nprint\n"), [7]);
});

test("exemplo do enunciado imprime 53", () => {
  assert.deepStrictEqual(runSource("let a = 42 + 5; print a + 6;"), [53]);
});

test("exemplo do tutorial imprime 62", () => {
  assert.deepStrictEqual(runSource("let a = 42 + 2; let b = 15 + 3; print a + b;"), [62]);
});

test("vários prints na ordem", () => {
  assert.deepStrictEqual(runSource("print 1; print 2 + 3; print 10 - 4;"), [1, 5, 6]);
});

test("variável pode ser reatribuída", () => {
  assert.deepStrictEqual(runSource("let x = 10; let x = x + 5; print x;"), [15]);
});

test("multiplicação e divisão inteira", () => {
  assert.deepStrictEqual(runSource("print 2 + 3 * 4; print 7 / 2; print 100 / 5 / 2;"), [14, 3, 10]);
});

test("resultado negativo", () => {
  assert.deepStrictEqual(runSource("print 5 - 9;"), [-4]);
});

test("divisão por zero gera erro", () => {
  assert.throws(() => runSource("print 5 / 0;"), /divisão por zero/);
});

test("variável não definida gera erro", () => {
  assert.throws(() => runSource("print y + 1;"), /variável não definida: y/);
});

test("comando desconhecido gera erro", () => {
  assert.throws(() => runCode("push 1\njump"), /comando desconhecido: jump/);
});
