const Parser = require("./Parser");
const Interpretador = require("./Interpretador");

const input = `
  let a = 42 + 2;
  let b = 15 + 3;
  print a + b;
`;

const p = new Parser(input);
p.parse();
console.log(p.output());

const i = new Interpretador(p.output());
i.run();
