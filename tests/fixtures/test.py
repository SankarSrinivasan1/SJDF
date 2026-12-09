
import json
import os
import sys

sys.path.insert(
    0,
    os.path.abspath(
        os.path.join(os.path.dirname(__file__), "../../python")
    )
)

from parser import parse_sjdf
from errors import SJDFError

fixture_path = os.path.join(
    os.path.dirname(__file__),
    "parser_cases.json"
)

with open(fixture_path, "r", encoding="utf-8") as file:
    cases = json.load(file)

passed = 0

for test_case in cases:
    if test_case.get("error") is True:
        try:
            parse_sjdf(test_case["input"])
        except SJDFError as error:
            if "errorCode" in test_case:
                assert error.code == test_case["errorCode"], (
                    f"Wrong error code: {test_case['name']}"
                )

            if "line" in test_case:
                assert error.line == test_case["line"], (
                    f"Wrong line: {test_case['name']}"
                )

            if "column" in test_case:
                assert error.column == test_case["column"], (
                    f"Wrong column: {test_case['name']}"
                )
        else:
            raise AssertionError(
                f"Expected an error: {test_case['name']}"
            )

        print(f"PASS: {test_case['name']}")

    else:
        actual = parse_sjdf(test_case["input"])
        expected = test_case["expected"]

        assert actual == expected, (
            f"Failed: {test_case['name']}\n"
            f"Expected: {expected}\n"
            f"Actual: {actual}"
        )

        print(f"PASS: {test_case['name']}")

    passed += 1

print(f"\n{passed} shared SJDF fixtures passed!")
