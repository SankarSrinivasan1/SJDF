
const assert = require("assert");
const parseSJDF = require("./parser");

// Test 1: Basic values
assert.deepStrictEqual(
  parseSJDF("name: Sankar\nage: 35\nactive: true"),
  { name: "Sankar", age: 35, active: true }
);

// Test 2: Nested objects
assert.deepStrictEqual(
  parseSJDF("user:\n  name: Sankar\n  city: Chennai"),
  { user: { name: "Sankar", city: "Chennai" } }
);

// Test 3: Inline arrays
assert.deepStrictEqual(
  parseSJDF("skills: [stocks, options, trading]"),
  { skills: ["stocks", "options", "trading"] }
);

// Test 4: Block arrays
assert.deepStrictEqual(
  parseSJDF("skills:\n  - stocks\n  - options"),
  { skills: ["stocks", "options"] }
);

// Test 5: Decimal numbers
assert.deepStrictEqual(
  parseSJDF("price: 125.50"),
  { price: 125.5 }
);

// Test 6: Negative numbers
assert.deepStrictEqual(
  parseSJDF("change: -12.75"),
  { change: -12.75 }
);

// Test 7: Empty arrays
assert.deepStrictEqual(
  parseSJDF("items: []"),
  { items: [] }
);

// Test 8: URLs
assert.deepStrictEqual(
  parseSJDF("website: https://example.com"),
  { website: "https://example.com" }
);

// Test 9: Time values
assert.deepStrictEqual(
  parseSJDF("market_open: 09:15"),
  { market_open: "09:15" }
);

// Test 10: Return to root level after nested object
assert.deepStrictEqual(
  parseSJDF("user:\n  name: Sankar\nactive: true"),
  {
    user: {
      name: "Sankar"
    },
    active: true
  }
);

// Test 11: Deeply nested objects
assert.deepStrictEqual(
  parseSJDF("company:\n  employee:\n    name: Sankar\n    role: consultant"),
  {
    company: {
      employee: {
        name: "Sankar",
        role: "consultant"
      }
    }
  }
);

// Test 12: Multiple sibling objects
assert.deepStrictEqual(
  parseSJDF(
    "employees:\n  first:\n    name: Ravi\n  second:\n    name: Kumar"
  ),
  {
    employees: {
      first: {
        name: "Ravi"
      },
      second: {
        name: "Kumar"
      }
    }
  }
);

// Test 13: Array of objects
assert.deepStrictEqual(
  parseSJDF(
    "employees:\n  - name: Ravi\n    age: 30\n  - name: Kumar\n    age: 35"
  ),
  {
    employees: [
      { name: "Ravi", age: 30 },
      { name: "Kumar", age: 35 }
    ]
  }
);

// Test 14: Nested objects inside array items
assert.deepStrictEqual(
  parseSJDF(
    "employees:\n  - name: Ravi\n    address:\n      city: Chennai\n      country: India\n  - name: Kumar\n    address:\n      city: Madurai\n      country: India"
  ),
  {
    employees: [
      {
        name: "Ravi",
        address: {
          city: "Chennai",
          country: "India"
        }
      },
      {
        name: "Kumar",
        address: {
          city: "Madurai",
          country: "India"
        }
      }
    ]
  }
);

// Test 15: Arrays inside objects inside arrays
assert.deepStrictEqual(
  parseSJDF(
    "departments:\n  - name: Engineering\n    members:\n      - Ravi\n      - Kumar\n  - name: Sales\n    members:\n      - Arun\n      - Priya"
  ),
  {
    departments: [
      {
        name: "Engineering",
        members: ["Ravi", "Kumar"]
      },
      {
        name: "Sales",
        members: ["Arun", "Priya"]
      }
    ]
  }
);

 // Test 16: Empty objects and arrays
assert.deepStrictEqual(
  parseSJDF("settings:\nitems: []\nactive: true"),
  {
    settings: {},
    items: [],
    active: true
  }
);

// Test 17: Strings containing colons and commas
assert.deepStrictEqual(
  parseSJDF(
    'website: https://example.com:8080\nmessage: Hello, world\nmarket_open: 09:15'
  ),
  {
    website: "https://example.com:8080",
    message: "Hello, world",
    market_open: "09:15"
  }
);

// Test 18: Quoted strings
assert.deepStrictEqual(
  parseSJDF(
    'author: "Sankar Srinivasan"\nmessage: "Hello, world!"\nlocation: "Madurai, Tamil Nadu"'
  ),
  {
    author: "Sankar Srinivasan",
    message: "Hello, world!",
    location: "Madurai, Tamil Nadu"
  }
);

// Test 19: Escaped quotation marks
assert.deepStrictEqual(
  parseSJDF('message: "He said \\"Hello\\""'),
  {
    message: 'He said "Hello"'
  }
);

// Test 20: Commas inside quoted inline array strings
assert.deepStrictEqual(
  parseSJDF('messages: ["Hello, world", "Good morning", "How are you?"]'),
  {
    messages: [
      "Hello, world",
      "Good morning",
      "How are you?"
    ]
  }
);

// Test 21: Nested inline arrays
assert.deepStrictEqual(
  parseSJDF('matrix: [[1, 2], [3, 4]]'),
  {
    matrix: [
      [1, 2],
      [3, 4]
    ]
  }
);

// Test 22: Mixed data types in inline arrays
assert.deepStrictEqual(
  parseSJDF('data: ["Sankar", 35, true, [10, 20]]'),
  {
    data: [
      "Sankar",
      35,
      true,
      [10, 20]
    ]
  }
);

// Test 23: URLs inside inline arrays
assert.deepStrictEqual(
  parseSJDF('websites: ["https://example.com", "https://github.com/SankarSrinivasan1/SJDF"]'),
  {
    websites: [
      "https://example.com",
      "https://github.com/SankarSrinivasan1/SJDF"
    ]
  }
);

// Test 24: Reject trailing commas
assert.throws(() => {
  parseSJDF('items: [1, 2,]');
});

// Test 25: Reject leading commas
assert.throws(() => {
  parseSJDF('items: [, 2]');
});

// Test 26: Reject consecutive commas
assert.throws(() => {
  parseSJDF('items: [1,,2]');
});

console.log("All 26 SJDF JavaScript tests passed!");
