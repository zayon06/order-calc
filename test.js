const assert = require("assert");
const {getTotal} = require("./calc");

assert.strictEqual(getTotal(100,2), 220);
console.log("PASS: base total")
