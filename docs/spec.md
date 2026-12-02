
# SJDF Specification (v0.1)

**Simple Just Data Format**

SJDF is an experimental, human-readable data serialization format designed to represent structured data using simple key-value pairs, indentation and arrays.

This document describes the current intended syntax and supported data types.

## 1. Basic Structure

SJDF represents data using:

- Key-value pairs
- Nested objects
- Inline arrays
- Block arrays
- Primitive values

Example:

```text
name: Sankar
age: 35
active: true
```

## 2. Key-Value Pairs

A key and value are separated by the first colon.

```text
name: Sankar
country: India
website: https://example.com
```

Keys must not be empty.

## 3. Indentation and Nested Objects

Indentation defines nested structures.

```text
user:
  name: Sankar
  age: 35
  address:
    city: Madurai
    country: India
```

Rules:

- Root-level entries start at indentation zero.
- Nested entries use consistent indentation.
- Child entries must be indented more than their parent.
- Entries at the same nesting level must use the same indentation.
- Unexpected indentation is invalid.

The current implementations count leading whitespace characters. A universal indentation width and tab policy remain to be formally standardized.

## 4. Arrays

SJDF supports inline and block-style arrays.

### 4.1 Inline Arrays

```text
skills: [stocks, options, programming]
numbers: [10, 20, 30]
```

### 4.2 Block Arrays

```text
skills:
  - stocks
  - options
  - programming
```

### 4.3 Empty Arrays

```text
items: []
```

### 4.4 Arrays of Objects

```text
employees:
  - name: Ravi
    age: 30
  - name: Priya
    age: 28
```

### 4.5 Nested Arrays

```text
matrix: [[1, 2], [3, 4]]
```

### 4.6 Arrays with Mixed Values

```text
data: [Sankar, 35, true, [10, 20]]
```

### 4.7 Array Validation

Inline arrays must not contain:

- A trailing comma.
- A leading comma.
- Consecutive commas.

The following examples are invalid:

```text
values: [1, 2,]
values: [, 1, 2]
values: [1,, 2]
```

## 5. Data Types

The current implementations recognize the following values.

| Type | Examples |
|---|---|
| String | `Sankar`, `"Hello World"` |
| Integer | `10`, `-25` |
| Decimal | `3.14`, `-2.5` |
| Boolean | `true`, `false` |
| Null | `null` |
| Array | `[1, 2, 3]` |
| Object | Nested key-value pairs |

Boolean and null values use lowercase keywords.

## 6. Strings

Strings may be written without quotation marks when their content does not require quoting.

```text
name: Sankar
message: Hello world
```

Double-quoted strings support spaces and punctuation.

```text
message: "Hello, world!"
website: "https://example.com"
```

Escaped quotation marks and backslashes are supported in quoted strings.

```text
message: "He said \"Hello\""
```

## 7. Comments

A line beginning with `#` is treated as a comment.

```text
# User details
name: Sankar
age: 35
```

## 8. Empty Objects

An empty object can be represented using a key with no child entries.

```text
profile:
```

## 9. Parsing Behaviour

SJDF parsers convert supported values into native data structures.

Expected mappings:

| SJDF | JavaScript | Python |
|---|---|---|
| String | String | str |
| Integer | Number | int |
| Decimal | Number | float |
| Boolean | Boolean | bool |
| null | null | None |
| Array | Array | list |
| Object | Object | dict |

## 10. Error Handling

Parsers should reject malformed structures rather than silently interpreting invalid syntax.

The current test suite verifies rejection of:

- Empty keys.
- Missing colons.
- Unexpected indentation.
- Invalid inline arrays with leading, trailing or consecutive commas.

Additional validation rules will be standardized in future versions.

## 11. Implementation Status

SJDF v0.1 is experimental.

Current reference implementations:

- JavaScript
- Python

Both implementations have automated test suites.

Run all tests from the repository root:

```bash
./test.sh
```

## 12. Future Development

Potential areas for future standardization include:

- Formal string escaping rules.
- Duplicate key handling.
- Tab and indentation policies.
- Numeric notation.
- Unicode handling.
- Parser error conventions.
- Cross-language compatibility.
- Additional language implementations.

## Version

**SJDF Specification v0.1**

This specification is evolving alongside the reference implementations.
