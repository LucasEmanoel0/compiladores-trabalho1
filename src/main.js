const Parser = require("./Parser");

const input = "let a = 42 + 5 - 8;";
const p = new Parser(input);
p.parse();
