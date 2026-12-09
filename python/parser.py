try:
    from .errors import SJDFError
except ImportError:
    from errors import SJDFError



def parse_sjdf(text):
    if type(text) is not str:
        raise SJDFError(
            "UNSUPPORTED_TYPE",
            "SJDF input must be a built-in string"
        )

    # Validate line endings and whitespace before parsing.
    for position, char in enumerate(text):
        if char == "\r" and (
            position + 1 >= len(text) or text[position + 1] != "\n"
        ):
            line = text.count("\n", 0, position) + 1
            last_newline = text.rfind("\n", 0, position)
            column = position - last_newline
            raise SJDFError(
                "INVALID_WHITESPACE",
                "Standalone carriage return is not allowed",
                line=line,
                column=column
            )

    raw_lines = text.split("\n")

    for line_number, line in enumerate(raw_lines, start=1):
        for position, char in enumerate(line):
            if char == "\t":
                code = (
                    "INVALID_INDENTATION"
                    if all(c == " " for c in line[:position])
                    else "INVALID_WHITESPACE"
                )
                raise SJDFError(
                    code,
                    "Tabs are not allowed",
                    line=line_number,
                    column=position + 1
                )

        indent = len(line) - len(line.lstrip(" "))

        if line[indent:] == "" or line[indent:].startswith("#"):
            continue

        if indent % 2 != 0:
            raise SJDFError(
                "INVALID_INDENTATION",
                "Indentation must use increments of two spaces",
                line=line_number,
                column=indent
            )

    lines = text.splitlines()
    index = 0

    def get_indent(line):
        return len(line) - len(line.lstrip())


    def parse_value(value):
        value = value.strip()

        if value == "true":
            return True
        if value == "false":
            return False
        if value == "null":
            return None

        if value.startswith("[") and value.endswith("]"):
            content = value[1:-1].strip()

            if not content:
                return []

            items = []
            current = ""
            in_quotes = False
            escaped = False
            depth = 0

            for char in content:
                if escaped:
                    current += char
                    escaped = False
                    continue

                if char == "\\" and in_quotes:
                    current += char
                    escaped = True
                    continue

                if char == '"':
                    in_quotes = not in_quotes
                    current += char
                    continue

                if not in_quotes:
                    if char == "[":
                        depth += 1
                    elif char == "]":
                        depth -= 1

                    if char == "," and depth == 0:
                        if not current.strip():
                            raise SJDFError(
                                "INVALID_ARRAY",
                                "Empty array element is not allowed",
                                line=index + 1,
                                column=1
                            )

                        items.append(parse_value(current))
                        current = ""
                        continue

                current += char

            if not current.strip():
                raise SJDFError(
                    "INVALID_ARRAY",
                    "Empty array element is not allowed",
                    line=index + 1,
                    column=1
                )

            items.append(parse_value(current))
            return items

        try:
            return int(value)
        except ValueError:
            pass

        try:
            return float(value)
        except ValueError:
            pass

        if value.startswith('"') and value.endswith('"'):
            return value[1:-1].replace('\\"', '"').replace('\\\\', '\\')

        return value


    def next_content_line():
        nonlocal index

        while index < len(lines):
            line = lines[index]

            if not line.strip() or line.strip().startswith("#"):
                index += 1
                continue

            return line

        return None

    def parse_object(indent):
        nonlocal index
        result = {}

        while index < len(lines):
            line = next_content_line()

            if line is None:
                break

            current_indent = get_indent(line)

            if current_indent < indent:
                break

                if current_indent > indent:
                     raise SJDFError(
                    "INVALID_INDENTATION",
                    "Unexpected indentation",
                    line=index + 1,
                    column=1
                )

            content = line.strip()

            if content == "-" or content.startswith("- "):
                break

            if ":" not in content:
                 raise SJDFError(
                 "UNEXPECTED_TOKEN",
                 "Missing colon in object entry",
                 line=index + 1,
                 column=1
             )

            key, value = content.split(":", 1)
            key = key.strip()
            value = value.strip()
            if key in result:
                raise SJDFError(
                "DUPLICATE_KEY",
                "Duplicate object key",
                line=index + 1,
                column=current_indent + 1
            )

            if not key:
                raise SJDFError(
                    "INVALID_KEY",
                    "Object key cannot be empty",
                    line=index + 1,
                    column=current_indent + 1
                )
            

            index += 1
            next_line = next_content_line()

            if value:
                result[key] = parse_value(value)

            elif (
                next_line is not None
                and get_indent(next_line) > current_indent
            ):
                result[key] = parse_block(get_indent(next_line))

            else:
                result[key] = {}

        return result

    def parse_array(indent):
        nonlocal index
        result = []

        while index < len(lines):
            line = next_content_line()

            if line is None:
                break

            current_indent = get_indent(line)

            if current_indent < indent:
                break

                if current_indent > indent:
                    raise SJDFError(
                    "INVALID_INDENTATION",
                    "Unexpected array indentation",
                    line=index + 1,
                    column=1
                )

            content = line.strip()

            if content != "-" and not content.startswith("- "):
                break

            item = content[2:].strip()
            index += 1

            if not item:
                next_line = next_content_line()

                if (
                    next_line is not None
                    and get_indent(next_line) > current_indent
                ):
                    result.append(parse_block(get_indent(next_line)))
                else:
                    result.append(None)

                continue

            if ":" in item:
                key, value = item.split(":", 1)
                key = key.strip()
                value = value.strip()

                if not key:
                     raise SJDFError(
                     "INVALID_KEY",
                     "Array object key cannot be empty",
                     line=index + 1,
                     column=1
                )

                obj = {}

                if value:
                    obj[key] = parse_value(value)
                else:
                    next_line = next_content_line()

                    if (
                        next_line is not None
                        and get_indent(next_line) > current_indent
                    ):
                        obj[key] = parse_block(get_indent(next_line))
                    else:
                        obj[key] = {}

                next_line = next_content_line()

                if (
                    next_line is not None
                    and get_indent(next_line) > current_indent
                ):
                    properties = parse_object(get_indent(next_line))
                    obj.update(properties)

                result.append(obj)

            else:
                result.append(parse_value(item))

        return result

    def parse_block(indent):
        line = next_content_line()

        if line is None:
            return {}

        if get_indent(line) != indent:
            raise SJDFError(
                "INVALID_INDENTATION",
                "Invalid block indentation",
                line=index + 1,
                column=1
            )

        if (
            line.strip() == "-"
            or line.strip().startswith("- ")
        ):
            return parse_array(indent)

        return parse_object(indent)

    first_line = next_content_line()

    if first_line is None:
        return {}

    if get_indent(first_line) != 0:
        raise SJDFError(
            "INVALID_INDENTATION",
            "Root content must start at indentation zero",
            line=index + 1,
            column=1
        )

    return parse_object(0)
