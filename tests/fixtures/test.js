
const assert = require("assert");
const fs = require("fs");
const path = require("path");

const parseSJDF = require("../../js/parser");
const { SJDFError } = require("../../js/errors");

const fixturePath = path.join(__dirname, "parser_cases.json");
const cases = JSON.parse(fs.readFileSync(fixturePath, "utf8"));

let passed = 0;

for (const testCase of cases) {
  if (testCase.error === true) {
    assert.throws(
      () => parseSJDF(testCase.input),
      (error) => {
        assert.ok(error instanceof SJDFError);

        if (testCase.errorCode !== undefined) {
          assert.strictEqual(error.code, testCase.errorCode);
        }

        if (testCase.line !== undefined) {
          assert.strictEqual(error.line, testCase.line);
        }

        if (testCase.column !== undefined) {
          assert.strictEqual(error.column, testCase.column);
        }

        return true;
      },
      `Expected the correct error: ${testCase.name}`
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
