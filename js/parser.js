
const { SJDFError } = require("./errors");

function parseSJDF(input) {
  if (typeof input !== "string") {
    throw new SJDFError(
      "UNSUPPORTED_TYPE",
      "SJDF input must be a string"
    );
  }

  // Validate line endings and whitespace before parsing.
  for (let position = 0; position < input.length; position++) {
    if (
      input[position] === "\r" &&
      input[position + 1] !== "\n"
    ) {
      const before = input.slice(0, position);
      const line = before.split("\n").length;
      const lastNewline = before.lastIndexOf("\n");
      const column = position - lastNewline;

      throw new SJDFError(
        "INVALID_WHITESPACE",
        "Standalone carriage return is not allowed",
        { line, column }
      );
    }
  }

  const rawLines = input.split("\n");

  for (let lineNumber = 0; lineNumber < rawLines.length; lineNumber++) {
    const line = rawLines[lineNumber];

    for (let position = 0; position < line.length; position++) {
      if (line[position] === "\t") {
        const code = /^[ ]*$/.test(line.slice(0, position))
          ? "INVALID_INDENTATION"
          : "INVALID_WHITESPACE";

        throw new SJDFError(
          code,
          "Tabs are not allowed",
          { line: lineNumber + 1, column: position + 1 }
        );
      }
    }

    const indent = line.match(/^ */)[0].length;
    const content = line.slice(indent);

    if (content === "" || content.startsWith("#")) {
      continue;
    }

    if (indent % 2 !== 0) {
      throw new SJDFError(
        "INVALID_INDENTATION",
        "Indentation must use increments of two spaces",
        { line: lineNumber + 1, column: indent }
      );
    }
  }

  const lines = input.split(/\r?\n/);
  let index = 0;

  function getIndent(line) {
    return line.length - line.trimStart().length;
  }




function parseValue(value) {
  value = value.trim();

  if (value === "true") return true;
  if (value === "false") return false;
  if (value === "null") return null;

  if (/^-?\d+$/.test(value)) {
    return Number(value);
  }

  if (/^-?\d+\.\d+$/.test(value)) {
    return Number(value);
  }

  // Inline arrays
  if (value.startsWith("[") && value.endsWith("]")) {
    const content = value.slice(1, -1).trim();

    if (!content) return [];


const items = [];
let current = "";
let inQuotes = false;
let escaped = false;
let depth = 0;

for (const char of content) {
  if (escaped) {
    current += char;
    escaped = false;
    continue;
  }

  if (char === "\\" && inQuotes) {
    current += char;
    escaped = true;
    continue;
  }

  if (char === '"') {
    inQuotes = !inQuotes;
    current += char;
    continue;
  }

  if (!inQuotes) {
    if (char === "[") depth++;
    if (char === "]") depth--;

     if (char === "," && depth === 0) {
        if (!current.trim()) {
          throw new SJDFError(
  "INVALID_ARRAY",
  "Empty array element is not allowed",
  { line: index + 1, column: 1 }
);
        }

        items.push(parseValue(current));
        current = "";
        continue;
      }

  }

  current += char;
}

if (!current.trim()) {
  throw new SJDFError(
  "INVALID_ARRAY",
  "Empty array element is not allowed",
  { line: index + 1, column: 1 }
);
}

items.push(parseValue(current));

return items;


  }

  // Quoted strings with escaped characters
  if (value.startsWith('"') && value.endsWith('"')) {
    return value.slice(1, -1).replace(/\\(["\\])/g, "$1");
  }

  return value;
}


  function nextContentLine() {
    while (index < lines.length) {
      const line = lines[index];

      if (!line.trim() || line.trim().startsWith("#")) {
        index++;
        continue;
      }

      return line;
    }

    return null;
  }

  function parseObject(indent) {
    const result = {};

    while (index < lines.length) {
      const line = nextContentLine();

      if (line === null) break;

      const currentIndent = getIndent(line);

      if (currentIndent < indent) break;
      if (currentIndent > indent) {
          throw new SJDFError(
          "INVALID_INDENTATION",
          "Unexpected indentation",
          { line: index + 1, column: 1 }
  );
}

      const content = line.trim();

      if (content.startsWith("- ")) break;

      const colon = content.indexOf(":");

      if (colon === -1) {
        throw new SJDFError(
  "UNEXPECTED_TOKEN",
  "Missing colon in object entry",
  { line: index + 1, column: 1 }
);
      }

      const key = content.slice(0, colon).trim();
      const value = content.slice(colon + 1).trim();

      if (Object.prototype.hasOwnProperty.call(result, key)) {
          throw new SJDFError(
          "DUPLICATE_KEY",
          "Duplicate object key",
          { line: index + 1, column: currentIndent + 1 }
      );
}

      if (!key) {
  throw new SJDFError(
    "INVALID_KEY",
    "Object key cannot be empty",
    { line: index + 1, column: currentIndent + 1 }
  );
}
      index++;

      const nextLine = nextContentLine();

      if (value !== "") {
        result[key] = parseValue(value);
      } else if (
        nextLine !== null &&
        getIndent(nextLine) > currentIndent
      ) {
        result[key] = parseBlock(getIndent(nextLine));
      } else {
        result[key] = {};
      }
    }

    return result;
  }

  function parseArray(indent) {
    const result = [];

    while (index < lines.length) {
      const line = nextContentLine();

      if (line === null) break;

      const currentIndent = getIndent(line);

      if (currentIndent < indent) break;
      if (currentIndent > indent) {
        throw new SJDFError(
  "INVALID_INDENTATION",
  "Unexpected array indentation",
  { line: index + 1, column: 1 }
);
      }

      const content = line.trim();

      if (content !== "-" && !content.startsWith("- ")) break;

      const item = content.slice(2).trim();
      index++;

      if (item === "") {
        const nextLine = nextContentLine();

        if (
          nextLine !== null &&
          getIndent(nextLine) > currentIndent
        ) {
          result.push(parseBlock(getIndent(nextLine)));
        } else {
          result.push(null);
        }

        continue;
      }

      const colon = item.indexOf(":");

      if (colon !== -1) {
        const object = {};
        const key = item.slice(0, colon).trim();
        const value = item.slice(colon + 1).trim();

        if (!key) {
          throw new SJDFError(
  "INVALID_KEY",
  "Array object key cannot be empty",
  { line: index + 1, column: 1 }
);
        }

        if (value !== "") {
          object[key] = parseValue(value);
        } else {
          const nextLine = nextContentLine();

          if (
            nextLine !== null &&
            getIndent(nextLine) > currentIndent
          ) {
            object[key] = parseBlock(getIndent(nextLine));
          } else {
            object[key] = {};
          }
        }

        const nextLine = nextContentLine();

        if (
          nextLine !== null &&
          getIndent(nextLine) > currentIndent
        ) {
          const properties = parseObject(getIndent(nextLine));
          Object.assign(object, properties);
        }

        result.push(object);
      } else {
        result.push(parseValue(item));
      }
    }

    return result;
  }

  function parseBlock(indent) {
    const line = nextContentLine();

    if (line === null) return {};

    if (getIndent(line) !== indent) {
      throw new SJDFError(
  "INVALID_INDENTATION",
  "Invalid block indentation",
  { line: index + 1, column: 1 }
);
    }

    if (
        line.trim() === "-" ||
        line.trim().startsWith("- ")
       ) {
      return parseArray(indent);
    }

    return parseObject(indent);
  }

  const firstLine = nextContentLine();

  if (firstLine === null) return {};

  if (getIndent(firstLine) !== 0) {
    throw new SJDFError(
      "INVALID_INDENTATION",
      "Root content must start at indentation zero",
      { line: lines.indexOf(firstLine) + 1, column: 1 }
    );
  }

  return parseObject(0);
}

module.exports = parseSJDF;
