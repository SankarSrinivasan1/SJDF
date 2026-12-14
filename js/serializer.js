
function stringifySJDF(value) {
  function formatValue(item) {
    if (item === null) return "null";
    if (item === true) return "true";
    if (item === false) return "false";

    if (typeof item === "number") {
      if (!Number.isFinite(item)) {
        throw new TypeError("Invalid SJDF number");
      }

      return String(item);
    }

    if (typeof item === "string") {
      if (/[\r\n]/.test(item)) {
        throw new TypeError(
          "SJDF strings cannot contain line breaks"
        );
      }

      const needsQuotes =
        item === "" ||
        item !== item.trim() ||
        /^(true|false|null)$/.test(item) ||
        /^-?(0|[1-9]\d*)(\.\d+)?$/.test(item) ||
        /^[\[\{"]/.test(item) ||
        /["]/.test(item);

      if (needsQuotes) {
        return `"${item.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
      }

      return item;
    }

    throw new TypeError("Unsupported SJDF value");
  }

  function serializeArray(array, indent) {
    const padding = " ".repeat(indent);
    const lines = [];

    for (const item of array) {
      if (Array.isArray(item)) {
        if (item.length === 0) {
          lines.push(`${padding}- []`);
        } else {
          lines.push(`${padding}-`);
          lines.push(serializeArray(item, indent + 2));
        }
      } else if (
        item !== null &&
        typeof item === "object"
      ) {
        if (Object.keys(item).length === 0) {
          lines.push(`${padding}- {}`);
        } else {
          lines.push(`${padding}-`);
          lines.push(serializeObject(item, indent + 2));
        }
      } else {
        lines.push(`${padding}- ${formatValue(item)}`);
      }
    }

    return lines.join("\n");
  }

  function serializeObject(object, indent) {
    const lines = [];
    const padding = " ".repeat(indent);

    for (const [key, item] of Object.entries(object)) {
      if (
        item !== null &&
        typeof item === "object" &&
        !Array.isArray(item)
      ) {
        if (Object.keys(item).length === 0) {
          lines.push(`${padding}${key}:`);
        } else {
          lines.push(`${padding}${key}:`);
          lines.push(serializeObject(item, indent + 2));
        }
      } else if (Array.isArray(item)) {
        if (item.length === 0) {
          lines.push(`${padding}${key}: []`);
        } else if (
          item.every(
            element =>
              element === null ||
              typeof element !== "object"
          )
        ) {
          const formatted = item.map(formatValue);
          const inline =
            `${padding}${key}: [${formatted.join(", ")}]`;

          if ([...inline].length <= 80) {
            lines.push(inline);
          } else {
            lines.push(`${padding}${key}:`);
            lines.push(serializeArray(item, indent + 2));
          }
        } else {
          lines.push(`${padding}${key}:`);
          lines.push(serializeArray(item, indent + 2));
        }
      } else {
        lines.push(`${padding}${key}: ${formatValue(item)}`);
      }
    }

    return lines.join("\n");
  }

  if (
    value === null ||
    typeof value !== "object" ||
    Array.isArray(value)
  ) {
    throw new TypeError("SJDF root value must be an object");
  }

  return serializeObject(value, 0);
}

module.exports = stringifySJDF;
