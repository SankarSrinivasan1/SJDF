const assert = require("assert");
const stringifySJDF = require("./serializer");

// Test 1: Basic values
assert.strictEqual(
  stringifySJDF({
    name: "Sankar",
    age: 35,
    active: true,
    balance: null
  }),
  "name: Sankar\nage: 35\nactive: true\nbalance: null"
);

// Test 2: Preserve object insertion order
assert.strictEqual(
  stringifySJDF({
    city: "Chennai",
    name: "Sankar",
    age: 35
  }),
  "city: Chennai\nname: Sankar\nage: 35"
);

// Test 3: Nested objects
assert.strictEqual(
  stringifySJDF({
    user: {
      name: "Sankar",
      city: "Chennai"
    }
  }),
  "user:\n  name: Sankar\n  city: Chennai"
);

// Test 4: Empty object
assert.strictEqual(
  stringifySJDF({}),
  ""
);

// Test 5: Empty array
assert.strictEqual(
  stringifySJDF({ items: [] }),
  "items: []"
);

// Test 6: Inline string array
assert.strictEqual(
  stringifySJDF({
    skills: ["stocks", "options", "trading"]
  }),
  "skills: [stocks, options, trading]"
);

// Test 7: Inline numeric array
assert.strictEqual(
  stringifySJDF({
    prices: [100, 125.5, -20]
  }),
  "prices: [100, 125.5, -20]"
);

// Test 8: Mixed scalar array
assert.strictEqual(
  stringifySJDF({
    values: ["Sankar", 35, true, null]
  }),
  "values: [Sankar, 35, true, null]"
);

// Test 9: Array of objects
assert.strictEqual(
  stringifySJDF({
    employees: [
      { name: "Sankar", age: 35 },
      { name: "Rahul", age: 20 }
    ]
  }),
  "employees:\n  -\n    name: Sankar\n    age: 35\n  -\n    name: Rahul\n    age: 20"
);

// Test 10: Nested arrays
assert.strictEqual(
  stringifySJDF({
    matrix: [[1, 2], [3, 4]]
  }),
  "matrix:\n  -\n    - 1\n    - 2\n  -\n    - 3\n    - 4"
);

// Test 11: Mixed scalar and object array
assert.strictEqual(
  stringifySJDF({
    items: ["apple", { name: "orange" }, 25]
  }),
  "items:\n  - apple\n  -\n    name: orange\n  - 25"
);

// Test 12: Empty object inside array
assert.strictEqual(
  stringifySJDF({
    items: [{}]
  }),
  "items:\n  - {}"
);

// Test 13: Empty array inside array
assert.strictEqual(
  stringifySJDF({
    items: [[]]
  }),
  "items:\n  - []"
);

// Test 14: Null inside block array
assert.strictEqual(
  stringifySJDF({
    items: [null, "apple"]
  }),
  "items: [null, apple]"
);

// Test 15: Scalar array with exactly 80 characters stays inline
const value80 = "a".repeat(71);

assert.strictEqual(
  stringifySJDF({
    items: [value80]
  }),
  `items: [${value80}]`
);

// Test 16: Scalar array with 81 characters becomes a block array
const value81 = "a".repeat(72);

assert.strictEqual(
  stringifySJDF({
    items: [value81]
  }),
  `items:\n  - ${value81}`
);

// Test 17: Escape double quotes in strings
assert.strictEqual(
  stringifySJDF({
    message: 'He said "Hello"'
  }),
  'message: "He said \\"Hello\\""'
);

// Test 18: Escape backslashes inside a quoted string
assert.strictEqual(
  stringifySJDF({
    path: " C:\\Users\\Sankar "
  }),
  'path: " C:\\\\Users\\\\Sankar "'
);


// Test 19: Preserve backslash in an unquoted string
assert.strictEqual(
  stringifySJDF({
    path: "folder\\documents"
  }),
  "path: folder\\documents"
);

// Test 20: Reject newline inside a string
assert.throws(
  () => stringifySJDF({
    message: "Hello\nWorld"
  }),
  TypeError
);

console.log("All 20 initial SJDF serializer tests passed!");