const Scanner = require("./Scanner");

const input = "289-85+0+69";
const scan = new Scanner(input);
for (let i = 0; i < 7; i++) {
  console.log(scan.nextToken().toString());
}
