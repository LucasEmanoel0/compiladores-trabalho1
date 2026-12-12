const { test } = require("node:test");
const assert = require("node:assert");
const Scanner = require("../src/Scanner");
const TokenType = require("../src/TokenType");

function tokens(input) {
  const scan = new Scanner(input);
  const list = [];
  for (let tk = scan.nextToken(); tk.type !== TokenType.EOF; tk = scan.nextToken()) {
    list.push(tk.toString());
  }
  return list;
}

test("números com vários dígitos", () => {
  assert.deepStrictEqual(tokens("289-85+0+69"), [
    "<NUMBER>289</NUMBER>",
    "<MINUS>-</MINUS>",
    "<NUMBER>85</NUMBER>",
    "<PLUS>+</PLUS>",
    "<NUMBER>0</NUMBER>",
    "<PLUS>+</PLUS>",
    "<NUMBER>69</NUMBER>",
  ]);
});

test("ignora espaços, tabs e quebras de linha", () => {
  assert.deepStrictEqual(tokens(" 45 \t+\n 89 \r\n"), [
    "<NUMBER>45</NUMBER>",
    "<PLUS>+</PLUS>",
    "<NUMBER>89</NUMBER>",
  ]);
});

test("identificadores com letras, dígitos e _", () => {
  assert.deepStrictEqual(tokens("preco _x total2"), [
    "<IDENT>preco</IDENT>",
    "<IDENT>_x</IDENT>",
    "<IDENT>total2</IDENT>",
  ]);
});

test("let e print são palavras reservadas", () => {
  assert.deepStrictEqual(tokens("let a = 42 + 5; print a;"), [
    "<LET>let</LET>",
    "<IDENT>a</IDENT>",
    "<EQ>=</EQ>",
    "<NUMBER>42</NUMBER>",
    "<PLUS>+</PLUS>",
    "<NUMBER>5</NUMBER>",
    "<SEMICOLON>;</SEMICOLON>",
    "<PRINT>print</PRINT>",
    "<IDENT>a</IDENT>",
    "<SEMICOLON>;</SEMICOLON>",
  ]);
});

test("palavra que começa com let continua identificador", () => {
  assert.deepStrictEqual(tokens("letra printer"), ["<IDENT>letra</IDENT>", "<IDENT>printer</IDENT>"]);
});

test("operadores * e /", () => {
  assert.deepStrictEqual(tokens("6*2/3"), [
    "<NUMBER>6</NUMBER>",
    "<MULT>*</MULT>",
    "<NUMBER>2</NUMBER>",
    "<DIV>/</DIV>",
    "<NUMBER>3</NUMBER>",
  ]);
});

test("caractere desconhecido gera erro léxico", () => {
  assert.throws(() => tokens("4 % 2"), /lexical error at %/);
});
