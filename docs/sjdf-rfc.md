
# SJDF — Simple Just Data Format

**Version:** 0.1
**Status:** Draft
**Author:** Sankar Srinivasan
**Date:** 2 December 2026

---

## 1. Abstract

SJDF (Simple Just Data Format) is an experimental, human-readable data serialization format designed to represent structured information with less syntactic overhead than traditional formats such as JSON.

SJDF explores a simple approach based on key-value pairs, indentation and arrays.

Its primary goals are readability, simplicity and straightforward parsing.

SJDF is not intended to replace JSON in every application. It is an experiment in making structured data easier for humans to read and write.

## 2. Design Goals

SJDF follows these design principles:

- Reduce unnecessary syntax.
- Avoid commas between key-value entries.
- Minimize quotation marks where supported.
- Use indentation to express hierarchy.
- Support arrays and nested structures.
- Keep parser implementations understandable.
- Maintain consistent behaviour across programming languages.

## 3. Terminology

- **Key:** A string identifier associated with a value.
- **Value:** Data associated with a key.
- **Object:** A collection of key-value pairs.
- **Array:** An ordered collection of values.
- **Indentation:** Leading whitespace used to represent hierarchy.
- **Parser:** Software that converts SJDF text into native data structures.

## 4. Syntax Overview

### 4.1 Key-Value Pairs

A key and value are separated by the first colon.

```text
name: Sankar
age: 35
country: India
website: https://example.com
```

Keys must not be empty.

### 4.2 Nested Objects

Indentation represents nested objects.

```text
user:
  name: Sankar
  age: 35
  address:
    city: Madurai
    country: India
```

### 4.3 Inline Arrays

Arrays can be written inside square brackets.

```text
skills: [stocks, options, programming]
numbers: [10, 20, 30]
```

### 4.4 Block Arrays

Arrays can also use one item per line.

```text
skills:
  - stocks
  - options
  - programming
```

### 4.5 Arrays of Objects

```text
employees:
  - name: Ravi
    age: 30
  - name: Priya
    age: 28
```

### 4.6 Nested Arrays

```text
matrix: [[1, 2], [3, 4]]
```

## 5. Data Types

The current reference implementations recognize:

| Type | Examples |
|---|---|
| String | `Sankar`, `"Hello World"` |
| Integer | `35`, `-10` |
| Decimal | `3.14`, `-2.5` |
| Boolean | `true`, `false` |
| Null | `null` |
| Array | `[1, 2, 3]` |
| Object | Indented key-value structure |

Type inference is performed by the parser.

## 6. Strings and Quoting

Strings may be written without quotation marks.

```text
name: Sankar
message: Hello world
```

Double-quoted strings can preserve punctuation and spaces.

```text
message: "Hello, world!"
```

The current reference implementations support escaped quotation marks and backslashes in quoted strings.

The exact string escaping grammar remains subject to further standardization.

## 7. Comments

A line beginning with `#` is treated as a comment.

```text
# User information
name: Sankar
```

Comments are ignored by the current reference implementations.

## 8. Indentation Rules

Indentation defines nested structures.

The current reference implementations:

- Require root-level content to start at indentation zero.
- Use greater indentation for nested structures.
- Require sibling entries to use the same indentation level.
- Reject unexpected indentation.

A universal indentation width and strict tab policy remain open specification decisions.

## 9. Parsing Model

An SJDF parser is expected to:

1. Read the input.
2. Identify meaningful lines.
3. Determine indentation levels.
4. Identify key-value pairs.
5. Recognize arrays and nested objects.
6. Infer supported primitive data types.
7. Construct the corresponding native data structure.
8. Report malformed input.

Parsers should aim for consistent output across programming languages.

## 10. Error Handling

Implementations should detect malformed input, including:

- Empty keys.
- Missing colons.
- Unexpected indentation.
- Invalid inline arrays.
- Leading, trailing and consecutive commas in inline arrays.

Error messages should identify the problem clearly whenever possible.

## 11. Relationship with JSON

SJDF and JSON represent structured data using different syntax approaches.

JSON is an established standard with extensive tooling and broad ecosystem support.

SJDF explores a more human-oriented syntax with indentation-based nesting and reduced punctuation.

No claim is made that SJDF is universally faster, safer or more efficient than JSON. Such comparisons require formal benchmarking and broader testing.

## 12. Reference Implementations

The SJDF repository currently contains:

- JavaScript parser.
- Python parser.
- Automated test suites for both implementations.
- Shared test runner.
- Specification and example documents.

Repository:

https://github.com/SankarSrinivasan1/SJDF

## 13. Future Work

Potential future development areas include:

- Formal grammar definition.
- Standardized string escaping.
- Duplicate key handling.
- Strict indentation and tab rules.
- Unicode handling.
- Additional numeric formats.
- Schema validation.
- Streaming support.
- Additional language implementations.
- Cross-language compatibility tests.

## 14. Conclusion

SJDF explores a straightforward idea:

**Structured data should be easier for humans to read and write without becoming difficult for software to process.**

The project welcomes developers who want to experiment with the format, challenge its design and contribute to its evolution.

---

**SJDF Specification and RFC — Version 0.1 Draft**

Created by Sankar Srinivasan.
