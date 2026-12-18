from decimal import Decimal
import re

def stringify_sjdf(value):
    active_containers = set()
    
    def format_value(item):
        if item is None:
            return "null"

        if item is True:
            return "true"

        if item is False:
            return "false"

        if isinstance(item, int):
            if abs(item) > 9007199254740991:
                raise TypeError("SJDF integer exceeds safe integer range")

            return str(item)

        if isinstance(item, float):
            import math

            if not math.isfinite(item):
                raise TypeError("SJDF number must be finite")

            formatted = format(Decimal(str(item)), "f")

            if "." not in formatted:
                formatted += ".0"

            return formatted

        if isinstance(item, str):
            if any(
                ord(char) <= 0x1F or 0x7F <= ord(char) <= 0x9F
                for char in item
            ):
                raise TypeError("SJDF strings cannot contain control characters")

            if any(0xD800 <= ord(char) <= 0xDFFF for char in item):
                raise TypeError("SJDF strings cannot contain unpaired surrogates")        

            if (
                item == ""
                or item != item.strip()
                or item in ("true", "false", "null")
                or item.startswith(("[", "{", '"'))
                or '"' in item
            ):
                return '"' + item.replace("\\", "\\\\").replace('"', '\\"') + '"'

            return item

        raise TypeError("Unsupported SJDF value")


    def serialize_array(array, indent):
        padding = " " * indent
        lines = []

        container_id = id(array)

        if container_id in active_containers:
            raise TypeError("CIRCULAR_REFERENCE")

        active_containers.add(container_id)

        for item in array:
            if isinstance(item, list):
                if not item:
                    lines.append(f"{padding}- []")
                else:
                    lines.append(f"{padding}-")
                    lines.append(serialize_array(item, indent + 2))

            elif isinstance(item, dict):
                if not item:
                    lines.append(f"{padding}- {{}}")
                else:
                    lines.append(f"{padding}-")
                    lines.append(serialize_object(item, indent + 2))

            else:
                lines.append(f"{padding}- {format_value(item)}")

        active_containers.remove(container_id)
        return "\n".join(lines)

    def serialize_object(obj, indent):
        container_id = id(obj)

        if container_id in active_containers:
            raise TypeError("CIRCULAR_REFERENCE")

        active_containers.add(container_id)

        lines = []
        padding = " " * indent

        for key, item in obj.items():
            if not isinstance(key, str) or not re.fullmatch(
                r"[A-Za-z_][A-Za-z0-9_-]*", key
            ):
                raise TypeError(f"Invalid SJDF key: {key!r}")

            if isinstance(item, dict):
                lines.append(f"{padding}{key}:")
                if item:
                    lines.append(serialize_object(item, indent + 2))

            elif isinstance(item, list):
                if not item:
                    lines.append(f"{padding}{key}: []")

                elif all(not isinstance(element, (dict, list)) for element in item):
                    formatted = [format_value(element) for element in item]
                    inline = f"{padding}{key}: [{', '.join(formatted)}]"

                    if len(inline) <= 80:
                        lines.append(inline)
                    else:
                        lines.append(f"{padding}{key}:")
                        lines.append(serialize_array(item, indent + 2))

                else:
                    lines.append(f"{padding}{key}:")
                    lines.append(serialize_array(item, indent + 2))

            else:
                lines.append(f"{padding}{key}: {format_value(item)}")

        active_containers.remove(container_id)
        return "\n".join(lines)

    if not isinstance(value, dict):
        raise TypeError("SJDF root value must be an object")

    return serialize_object(value, 0)
