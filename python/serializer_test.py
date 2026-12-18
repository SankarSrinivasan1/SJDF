
from serializer import stringify_sjdf


def test_basic_values():
    assert stringify_sjdf({
        "name": "Sankar",
        "age": 45,
        "active": True,
        "balance": 125.5,
        "missing": None,
    }) == (
        "name: Sankar\n"
        "age: 45\n"
        "active: true\n"
        "balance: 125.5\n"
        "missing: null"
    )


def test_insertion_order():
    assert stringify_sjdf({
        "z": 1,
        "a": 2,
        "m": 3,
    }) == "z: 1\na: 2\nm: 3"


def test_nested_object():
    assert stringify_sjdf({
        "user": {
            "name": "Ravi",
            "age": 30,
        }
    }) == "user:\n  name: Ravi\n  age: 30"


def test_empty_root():
    assert stringify_sjdf({}) == ""


def test_empty_array():
    assert stringify_sjdf({"items": []}) == "items: []"


def test_inline_string_array():
    assert stringify_sjdf({
        "items": ["apple", "banana", "orange"]
    }) == "items: [apple, banana, orange]"


def test_inline_numeric_array():
    assert stringify_sjdf({
        "numbers": [10, 20, 30]
    }) == "numbers: [10, 20, 30]"


def test_mixed_scalar_array():
    assert stringify_sjdf({
        "values": ["apple", 25, True, None]
    }) == "values: [apple, 25, true, null]"


def test_array_of_objects():
    assert stringify_sjdf({
        "employees": [
            {"name": "Ravi", "age": 30},
            {"name": "Priya", "age": 28},
        ]
    }) == (
        "employees:\n"
        "  -\n"
        "    name: Ravi\n"
        "    age: 30\n"
        "  -\n"
        "    name: Priya\n"
        "    age: 28"
    )


def test_nested_arrays():
    assert stringify_sjdf({
        "matrix": [[1, 2], [3, 4]]
    }) == (
        "matrix:\n"
        "  -\n"
        "    - 1\n"
        "    - 2\n"
        "  -\n"
        "    - 3\n"
        "    - 4"
    )


def test_mixed_block_array():
    assert stringify_sjdf({
        "items": ["apple", {"name": "Ravi"}, 25]
    }) == (
        "items:\n"
        "  - apple\n"
        "  -\n"
        "    name: Ravi\n"
        "  - 25"
    )


def test_empty_object_in_array():
    assert stringify_sjdf({
        "items": [{}]
    }) == "items:\n  - {}"


def test_empty_array_in_array():
    assert stringify_sjdf({
        "items": [[]]
    }) == "items:\n  - []"


def test_null_in_block_array():
    assert stringify_sjdf({
        "items": ["apple", None, "banana"]
    }) == "items: [apple, null, banana]"


def test_80_character_inline_limit():
    value = "a" * 71
    result = stringify_sjdf({"items": [value]})
    assert len(result) == 80


def test_81_character_block_limit():
    value = "a" * 72
    result = stringify_sjdf({"items": [value]})
    assert result == "items:\n  - " + value


def test_escaped_quote():
    assert stringify_sjdf({
        "message": 'He said "Hello"'
    }) == 'message: "He said \\"Hello\\""'


def test_escaped_backslash():
    assert stringify_sjdf({
        "path": " C:\\Users\\Sankar "
    }) == 'path: " C:\\\\Users\\\\Sankar "'


def test_unquoted_backslash():
    assert stringify_sjdf({
        "path": "folder\\documents"
    }) == "path: folder\\documents"


def test_reject_newline():
    try:
        stringify_sjdf({"message": "Hello\nWorld"})
    except TypeError:
        return

    raise AssertionError("Expected TypeError for newline")
    

def test_valid_keys():
    assert stringify_sjdf({
        "name": "Sankar",
        "_value": 10,
        "stock-price": 250,
        "Stock_2026": True,
    }) == (
        "name: Sankar\n"
        "_value: 10\n"
        "stock-price: 250\n"
        "Stock_2026: true"
    )


def test_invalid_keys():
    invalid_keys = [
        "123name",
        "stock price",
        "stock.price",
        "stock:value",
        "",
    ]

    for key in invalid_keys:
        try:
            stringify_sjdf({key: "value"})
        except TypeError:
            continue

        raise AssertionError(f"Expected invalid key rejection: {key!r}")


def test_unsupported_types():
    unsupported_values = [
        (1, 2),
        {1, 2, 3},
        b"hello",
        object(),
    ]

    for value in unsupported_values:
        try:
            stringify_sjdf({"value": value})
        except TypeError:
            continue

        raise AssertionError(
            f"Expected unsupported type rejection: {type(value).__name__}"
        )


def test_integer_limits():
    assert stringify_sjdf({
        "maximum": 9007199254740991,
        "minimum": -9007199254740991,
    }) == (
        "maximum: 9007199254740991\n"
        "minimum: -9007199254740991"
    )


def test_reject_unsafe_integer():
    for value in (9007199254740992, -9007199254740992):
        try:
            stringify_sjdf({"value": value})
        except TypeError:
            continue

        raise AssertionError("Expected unsafe integer rejection")


def test_reject_non_finite_numbers():
    for value in (float("nan"), float("inf"), float("-inf")):
        try:
            stringify_sjdf({"value": value})
        except TypeError:
            continue

        raise AssertionError("Expected non-finite number rejection")


def test_decimal_formatting():
    assert stringify_sjdf({
        "whole": 10.0,
        "fraction": 12.5,
        "small": 0.000001,
        "tiny": 0.0000001,
        "negative_zero": -0.0,
    }) == (
        "whole: 10.0\n"
        "fraction: 12.5\n"
        "small: 0.000001\n"
        "tiny: 0.0000001\n"
        "negative_zero: -0.0"
    )


def test_large_decimal_formatting():
    assert stringify_sjdf({
        "large": 1e20,
        "larger": 1.2345678901234567e20,
    }) == (
        "large: 100000000000000000000.0\n"
        "larger: 123456789012345670000.0"
    )


def test_float_round_trip_precision():
    values = [
        0.1,
        0.30000000000000004,
        1.2345678901234567,
        2.2250738585072014e-308,
        5e-324,
    ]

    for value in values:
        output = stringify_sjdf({"value": value})
        serialized_value = output.split(": ", 1)[1]
        assert float(serialized_value) == value


def test_unicode_80_character_limit():
    value = "😀" * 71

    result = stringify_sjdf({"items": [value]})

    assert len(result) == 80
    assert result.startswith("items: [")


def test_unicode_81_character_limit():
    value = "😀" * 72

    result = stringify_sjdf({"items": [value]})

    assert result.startswith("items:\n")
    assert result.endswith("- " + value)


def test_reject_control_characters():
    invalid_values = [
        "hello\x00world",
        "hello\x07world",
        "hello\x1fworld",
        "hello\x7fworld",
        "hello\x80world",
        "hello\x9fworld",
    ]

    for value in invalid_values:
        try:
            stringify_sjdf({"value": value})
        except TypeError:
            continue

        raise AssertionError(
            f"Expected control character rejection: {value!r}"
        )


def test_reject_unpaired_surrogates():
    invalid_values = [
        "\ud800",
        "\udfff",
        "hello\ud800world",
    ]

    for value in invalid_values:
        try:
            stringify_sjdf({"value": value})
        except TypeError:
            continue

        raise AssertionError(
            f"Expected unpaired surrogate rejection: {value!r}"
        )


def test_circular_reference():
    value = {}
    value["self"] = value

    try:
        stringify_sjdf(value)
    except (TypeError, RecursionError):
        return

    raise AssertionError("Expected circular reference rejection")


if __name__ == "__main__":
    tests = [
        test_basic_values,
        test_insertion_order,
        test_nested_object,
        test_empty_root,
        test_empty_array,
        test_inline_string_array,
        test_inline_numeric_array,
        test_mixed_scalar_array,
        test_array_of_objects,
        test_nested_arrays,
        test_mixed_block_array,
        test_empty_object_in_array,
        test_empty_array_in_array,
        test_null_in_block_array,
        test_80_character_inline_limit,
        test_81_character_block_limit,
        test_escaped_quote,
        test_escaped_backslash,
        test_unquoted_backslash,
        test_reject_newline,
        test_valid_keys,
        test_invalid_keys,
        test_unsupported_types,
        test_integer_limits,
        test_reject_unsafe_integer,
        test_reject_non_finite_numbers,
        test_decimal_formatting,
        test_large_decimal_formatting,
        test_float_round_trip_precision,
        test_unicode_81_character_limit,
        test_unicode_80_character_limit,
        test_reject_control_characters,
        test_reject_unpaired_surrogates,
        test_circular_reference

    ]

    for test in tests:
        test()

    print(f"All {len(tests)} initial SJDF Python serializer tests passed!")
