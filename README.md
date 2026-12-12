# Tradutor de Aquecimento

Trabalho 1 de Compiladores: um tradutor de expressões aritméticas da notação infixa para a pós-fixa. Ele segue os 8 passos do tutorial [Tradução dirigida por sintaxe](https://profsergiocosta.notion.site/Tradu-o-dirigida-por-sintaxe-bc590c67d8234f81bee5cfdb505f2dd1) do Prof. Sérgio Costa, baseado no [Capítulo 2 do livro da disciplina](https://lambdageo.github.io/nand2tetris-compilador/unidade-1-frontend/02-aquecimento-tradutor/).

**Aluno:** Lucas Emanoel Amaral Gomes (20250071250)
**Linguagem:** JavaScript (Node.js)

## 🎥 Vídeo

[Assistir no Google Drive](https://drive.google.com/file/d/17V1jV4qduj8qUXK1o8sybcnpvXn1eJ6O/view?usp=sharing)

## Exemplo

Entrada:

```
let a = 42 + 5;
print a + 6;
```

Tradução gerada pelo Parser:

```
push 42
push 5
add
pop a
push a
push 6
add
print
```

O Interpretador executa a tradução e imprime `53`.

## Como executar

Requer Node.js 18 ou mais novo.

```bash
npm start
npm test
```

`npm start` roda o exemplo de `src/main.js`: mostra a tradução e depois o resultado dos `print`.
`npm test` roda os 27 testes de `test/`.

## Estrutura

| Arquivo | Responsabilidade |
|---|---|
| `src/Scanner.js` | Analisador léxico: ignora espaços em branco e agrupa os caracteres em tokens (números de vários dígitos, identificadores, `let`, `print`, `+ - * / = ;`). |
| `src/Token.js`, `src/TokenType.js` | Token formado por tipo e lexema. |
| `src/Parser.js` | Analisador sintático descendente recursivo, com um método por não-terminal. Emite a tradução pós-fixa (`push`, `pop`, `add`, `sub`, `mul`, `div`, `print`). |
| `src/Interpretador.js` | Executa a tradução sobre uma pilha e um mapa de variáveis. |
| `src/main.js` | Liga o Parser ao Interpretador. |

## Gramática

```
statements   -> statement*
statement    -> printStatement | letStatement
printStatement -> 'print' expr ';'
letStatement -> 'let' identifier '=' expr ';'
expr         -> term oper
oper         -> '+' term oper | '-' term oper | ε
term         -> factor mulOper
mulOper      -> '*' factor mulOper | '/' factor mulOper | ε
factor       -> number | identifier
number       -> [0-9]+
identifier   -> [a-zA-Z_][a-zA-Z0-9_]*
```

A recursão à esquerda foi eliminada, como no Passo 1 do tutorial. Assim, cada regra vira um método do Parser sem laço infinito.

## Extensão: `*` e `/`

Para que `*` e `/` sejam calculados antes de `+` e `-`, a gramática ganhou um nível a mais. O antigo `term` (número ou identificador) passou a se chamar `factor`, e o novo `term` junta fatores com `*` e `/` (regra `mulOper`). Por exemplo, `2 + 3 * 4` vira `push 2, push 3, push 4, mul, add`, que dá 14. Os operadores do mesmo nível associam à esquerda: `8 / 2 * 3` é `(8 / 2) * 3`.

No Interpretador, `div` faz divisão inteira, e dividir por zero gera erro.

## Desenvolvimento

O histórico de commits segue os passos do tutorial:

| Commit | Passo |
|---|---|
| Tradutor caractere a caractere para `+` e `-` | 1 |
| Extração do analisador léxico | 2 e 3 |
| Tokens com tipo e lexema e números de vários dígitos | 4 |
| Parser com `number` e espaços em branco | 5 |
| Identificadores e regra `term` | 6 |
| Palavra reservada `let` e atribuição | 6 |
| Comando `print` e lista de statements | 7 |
| Interpretador | 8 |
| Multiplicação e divisão | extensão |
| Testes | – |
