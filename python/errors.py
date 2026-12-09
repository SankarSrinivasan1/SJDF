try:
    from .error_codes import ERROR_CODES
except ImportError:
    from error_codes import ERROR_CODES


class SJDFError(Exception):
    def __init__(
        self,
        code,
        message,
        line=None,
        column=None,
        path=None,
        byte_offset=None
    ):
        if code not in ERROR_CODES.values():
            raise TypeError(f"Unknown SJDF error code: {code}")

        super().__init__(message)

        self.code = code
        self.message = message

        if line is not None:
            self.line = line

        if column is not None:
            self.column = column

        if path is not None:
            self.path = path

        if byte_offset is not None:
            self.byte_offset = byte_offset
