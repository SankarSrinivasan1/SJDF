# SJDF — Simple Just Data Format

![SJDF Logo](https://raw.githubusercontent.com/SankarSrinivasan1/SJDF/main/images/SJDF.png)

**A human-friendly alternative to JSON.**

Less syntax. More clarity. Cleaner data.

SJDF (Simple Just Data Format) is an experimental, lightweight data serialization format designed to make structured data easier for humans to read and write.

No comma confusion.
No unnecessary bracket clutter.
Just clean, readable data.

**Created by Sankar Srinivasan.**

---

## Why SJDF?

JSON is widely used and extremely useful. However, writing and maintaining deeply nested JSON can sometimes become difficult.

Common developer frustrations include:

- Missing commas that cause parsing errors.
- Repetitive quotation marks.
- Nested structures that become difficult to scan.
- Verbose syntax for simple data.

SJDF explores a simpler approach to representing structured information.

Our goal is straightforward:

**Make structured data easier for humans without sacrificing machine readability.**

## Quick Example

### JSON

```json
{
  "user": {
    "name": "John",
    "age": 35,
    "skills": ["stocks", "options", "risk"]
  }
}
```

### SJDF

```text
user:
  name: John
  age: 35
  skills: [stocks, options, risk]
```

The same information, expressed using a simpler visual structure.

---

## Key Features

SJDF is designed around the following principles:

- Minimal and readable syntax.
- No comma separators between key-value entries.
- Optional quotation marks where supported by the implementation.
- Indentation-based nested structures.
- Array representation.
- Simple parsing approach.
- Comments beginning with `#`.

See the implementation and examples in this repository for the current supported syntax.

---

## Syntax Overview

### 1. Key-value pairs

```text
name: John
age: 35
country: India
```

### 2. Nested structures

```text
user:
  name: John
  age: 35
```

### 3. Inline arrays

```text
skills: [stocks, options, risk]
```

### 4. List-style arrays

```text
skills:
  - stocks
  - options
  - risk
```

### 5. Boolean values

```text
active: true
verified: false
```

### 6. Comments

```text
# User information
name: John
age: 35
```

Refer to the actual parser implementation for the precise rules governing types, quoting, escaping and nested arrays.

---


## Running Tests

SJDF includes automated tests for its JavaScript and Python parsers.

To run all tests:

```bash
./test.sh
```

To run JavaScript tests only:

```bash
cd js
node test.js
```

To run Python tests only:

```bash
cd python
python test.py
```

The test suite currently covers:

- Basic key-value pairs
- Nested objects and deep nesting
- Multiple sibling objects
- Arrays of primitive values
- Arrays of objects
- Nested objects inside arrays
- Arrays inside nested objects
- Empty objects and arrays
- Strings containing colons and commas
- Quoted strings with spaces and punctuation
- Escaped quotation marks
- Commas inside quoted array strings
- Nested inline arrays
- Mixed data types in arrays
- URLs inside inline arrays
- Rejection of trailing, leading and consecutive commas
---

## Getting Started

You can explore SJDF directly from this repository.

### Requirements

- Git
- Node.js for the JavaScript implementation
- Python for the Python implementation

### Clone the Repository

```bash
git clone https://github.com/SankarSrinivasan1/SJDF.git
cd SJDF
```

### JavaScript Implementation

```bash
cd js
node test.js
```

### Python Implementation

```bash
cd python
python test.py
```

These commands run the existing test scripts included in the repository.

---

## Project Structure

```text
SJDF/
│
├── docs/
│   ├── sjdf-rfc.md
│   ├── spec.md
│   └── use-cases.md
│
├── examples/
│   ├── arrays.md
│   ├── basic.sjdf
│   ├── block_array.sjdf
│   ├── inline_array.sjdf
│   ├── nested.sjdf
│   └── sample.md
│
├── images/
│   └── SJDF.png
│
├── js/
│   ├── parser.js
│   ├── parser.backup.js
│   └── test.js
│
├── python/
│   ├── parser.py
│   └── test.py
│
├── .gitignore
├── LICENSE
├── README.md
├── TRADEMARK.md
└── test.sh
```

---

## Who Is SJDF For?

SJDF is being explored for applications such as:

- Software development.
- Configuration files.
- API data representation.
- Developer tools.
- Data exchange experiments.
- AI application workflows.
- Educational programming projects.

These are potential application areas, not claims of existing production integrations.

---

## Project Status

SJDF is an evolving open-source project.

We welcome developers who want to:

- Explore the format.
- Test the implementations.
- Report bugs.
- Suggest improvements.
- Develop language integrations.
- Improve documentation.

Our immediate focus is to strengthen the specification, parser reliability, testing and developer experience.

---

## Contributing

We welcome constructive contributions from developers around the world.

You can help by:

1. Exploring the existing implementations.
2. Reporting bugs through GitHub Issues.
3. Suggesting syntax improvements.
4. Contributing code.
5. Improving examples and documentation.

Repository:

https://github.com/SankarSrinivasan1/SJDF

Issues:

https://github.com/SankarSrinivasan1/SJDF/issues

---

## Our Vision

SJDF began with a simple question:

**What if structured data were designed to be easier for humans to read and write?**

The idea came from working with software, APIs and algorithmic trading applications, where debugging complicated data structures can consume valuable development time.

JSON is powerful. It has earned its place in modern software development.

But there is always room to explore better ways of expressing information.

SJDF is our attempt to explore that possibility.

We do not expect developers to abandon existing standards. We invite them to experiment, challenge our ideas and help improve SJDF.

---

## Support the Project

SJDF is an independent open-source project created by Sankar Srinivasan.

If you find the project interesting, you can help it grow by:

- Giving the repository a GitHub star.
- Sharing it with other developers.
- Reporting bugs.
- Contributing improvements.
- Supporting future development.

GitHub Repository:

https://github.com/SankarSrinivasan1/SJDF

Sponsorship opportunities will be announced as the project develops.

---

## License

See the repository's LICENSE file for licensing terms.

---

## Project Author

**Sankar Srinivasan**

Creator and maintainer of SJDF — Simple Just Data Format.

Website: https://beacons.ai/sankarsrinivasan

---

**SJDF — Less Syntax. More Clarity.**