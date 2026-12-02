const assert = require("assert");
const fs = require("fs");
const path = require("path");

const parseSJDF = require("../../js/parser");

const fixturePath = path.join(__dirname, "parser_cases.json");
const cases = JSON.parse(fs.readFileSync(fixturePath, "utf8"));

let passed = 0;

for (const testCase of cases) {
  if (testCase.error === true) {
    assert.throws(
      () => parseSJDF(testCase.input),
      undefined,
      `Expected an error: ${testCase.name}`
    );

    console.log(`PASS: ${testCase.name}`);
  } else {
    const actual = parseSJDF(testCase.input);

    assert.deepStrictEqual(
      actual,
      testCase.expected,
      `Failed: ${testCase.name}`
    );

    console.log(`PASS: ${testCase.name}`);
  }

  passed++;
}

console.log(`\n${passed} shared SJDF fixtures passed!`);