const Parser = require("./Parser");

const input = "45  + 89   -       876";
const p = new Parser(input);
p.parse();
