const Parser = require("./Parser");

const input = "8+5-7+9";
const p = new Parser(input);
p.parse();
