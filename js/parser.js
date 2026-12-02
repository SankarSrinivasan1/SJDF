
function parseSJDF(input) {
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
          throw new Error("Empty array element is not allowed");
        }

        items.push(parseValue(current));
        current = "";
        continue;
      }

  }

  current += char;
}

if (!current.trim()) {
  throw new Error("Empty array element is not allowed");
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
        throw new Error("Unexpected indentation at line " + (index + 1));
      }

      const content = line.trim();

      if (content.startsWith("- ")) break;

      const colon = content.indexOf(":");

      if (colon === -1) {
        throw new Error("Missing colon at line " + (index + 1));
      }

      const key = content.slice(0, colon).trim();
      const value = content.slice(colon + 1).trim();

      if (!key) {
        throw new Error("Empty key at line " + (index + 1));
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
        throw new Error("Unexpected array indentation at line " + (index + 1));
      }

      const content = line.trim();

      if (!content.startsWith("- ")) break;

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
          throw new Error("Empty array object key");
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
      throw new Error("Invalid indentation at line " + (index + 1));
    }

    if (line.trim().startsWith("- ")) {
      return parseArray(indent);
    }

    return parseObject(indent);
  }

  const firstLine = nextContentLine();

  if (firstLine === null) return {};

  if (getIndent(firstLine) !== 0) {
    throw new Error("Root content must start at indentation zero");
  }

  return parseObject(0);
}

module.exports = parseSJDF;
