const Parser = require("./Parser");

const input = `
  let a = 42 + 5 - 8;
  let b = 56 + 8;
  print a + b + 6;
`;
const p = new Parser(input);
p.parse();
