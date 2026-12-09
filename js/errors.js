const { ERROR_CODES } = require("./error_codes");

class SJDFError extends Error {
  constructor(code, message, details = {}) {
    if (!Object.values(ERROR_CODES).includes(code)) {
      throw new TypeError(`Unknown SJDF error code: ${code}`);
    }

    super(message);

    this.name = "SJDFError";
    this.code = code;

    if (details.line !== undefined) this.line = details.line;
    if (details.column !== undefined) this.column = details.column;
    if (details.path !== undefined) this.path = details.path;
    if (details.byteOffset !== undefined) this.byteOffset = details.byteOffset;
  }
}

module.exports = { SJDFError };
