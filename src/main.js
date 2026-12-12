const Parser = require("./Parser");
const Interpretador = require("./Interpretador");

const input = `
  let a = 42 + 5 * 2;
  let b = a / 4 - 1;
  print a + b * 2;
`;

const p = new Parser(input);
p.parse();
console.log(p.output());

const i = new Interpretador(p.output());
i.run();
