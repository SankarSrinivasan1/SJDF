from errors import SJDFError
from parser import parse_sjdf

# Test 1: Basic values
assert parse_sjdf("name: Sankar\nage: 35\nactive: true") == {
    "name": "Sankar",
    "age": 35,
    "active": True
}

# Test 2: Nested objects
assert parse_sjdf("user:\n  name: Sankar\n  city: Chennai") == {
    "user": {
        "name": "Sankar",
        "city": "Chennai"
    }
}

# Test 3: Inline arrays
assert parse_sjdf("skills: [stocks, options, trading]") == {
    "skills": ["stocks", "options", "trading"]
}

# Test 4: Block arrays
assert parse_sjdf("skills:\n  - stocks\n  - options") == {
    "skills": ["stocks", "options"]
}

# Test 5: Decimal numbers
assert parse_sjdf("price: 125.50") == {
    "price": 125.5
}

# Test 6: Negative numbers
assert parse_sjdf("change: -12.75") == {
    "change": -12.75
}

# Test 7: Empty arrays
assert parse_sjdf("items: []") == {
    "items": []
}

# Test 8: URLs
assert parse_sjdf("website: https://example.com") == {
    "website": "https://example.com"
}

# Test 9: Time values
assert parse_sjdf("market_open: 09:15") == {
    "market_open": "09:15"
}

# Test 10: Return to root level after nested object
assert parse_sjdf("user:\n  name: Sankar\nactive: true") == {
    "user": {
        "name": "Sankar"
    },
    "active": True
}

# Test 11: Deeply nested objects
assert parse_sjdf(
    "company:\n  employee:\n    name: Sankar\n    role: consultant"
) == {
    "company": {
        "employee": {
            "name": "Sankar",
            "role": "consultant"
        }
    }
}

# Test 12: Multiple sibling objects
assert parse_sjdf(
    "employees:\n  first:\n    name: Ravi\n  second:\n    name: Kumar"
) == {
    "employees": {
        "first": {
            "name": "Ravi"
        },
        "second": {
            "name": "Kumar"
        }
    }
}

# Test 13: Array of objects
assert parse_sjdf(
    "employees:\n  - name: Ravi\n    age: 30\n  - name: Kumar\n    age: 35"
) == {
    "employees": [
        {"name": "Ravi", "age": 30},
        {"name": "Kumar", "age": 35}
    ]
}

# Test 14: Nested objects inside array items
assert parse_sjdf(
    "employees:\n  - name: Ravi\n    address:\n      city: Chennai\n      country: India\n  - name: Kumar\n    address:\n      city: Madurai\n      country: India"
) == {
    "employees": [
        {
            "name": "Ravi",
            "address": {
                "city": "Chennai",
                "country": "India"
            }
        },
        {
            "name": "Kumar",
            "address": {
                "city": "Madurai",
                "country": "India"
            }
        }
    ]
}

# Test 15: Arrays inside objects inside arrays
assert parse_sjdf(
    "departments:\n  - name: Engineering\n    members:\n      - Ravi\n      - Kumar\n  - name: Sales\n    members:\n      - Arun\n      - Priya"
) == {
    "departments": [
        {
            "name": "Engineering",
            "members": ["Ravi", "Kumar"]
        },
        {
            "name": "Sales",
            "members": ["Arun", "Priya"]
        }
    ]
}

# Test 16: Empty objects and arrays
assert parse_sjdf(
    "settings:\nitems: []\nactive: true"
) == {
    "settings": {},
    "items": [],
    "active": True
}

# Test 17: Strings containing colons and commas
assert parse_sjdf(
    "website: https://example.com:8080\nmessage: Hello, world\nmarket_open: 09:15"
) == {
    "website": "https://example.com:8080",
    "message": "Hello, world",
    "market_open": "09:15"
}

# Test 18: Quoted strings
assert parse_sjdf(
    'author: "Sankar Srinivasan"\nmessage: "Hello, world!"\nlocation: "Madurai, Tamil Nadu"'
) == {
    "author": "Sankar Srinivasan",
    "message": "Hello, world!",
    "location": "Madurai, Tamil Nadu"
}

# Test 19: Escaped quotation marks
assert parse_sjdf('message: "He said \\"Hello\\""') == {
    "message": 'He said "Hello"'
}

# Test 20: Commas inside quoted inline array strings
assert parse_sjdf(
    'messages: ["Hello, world", "Good morning", "How are you?"]'
) == {
    "messages": [
        "Hello, world",
        "Good morning",
        "How are you?"
    ]
}

# Test 21: Nested inline arrays
assert parse_sjdf('matrix: [[1, 2], [3, 4]]') == {
    "matrix": [
        [1, 2],
        [3, 4]
    ]
}

# Test 22: Mixed data types in inline arrays
assert parse_sjdf('data: ["Sankar", 35, true, [10, 20]]') == {
    "data": [
        "Sankar",
        35,
        True,
        [10, 20]
    ]
}

# Test 23: URLs inside inline arrays
assert parse_sjdf(
    'websites: ["https://example.com", "https://github.com/SankarSrinivasan1/SJDF"]'
) == {
    "websites": [
        "https://example.com",
        "https://github.com/SankarSrinivasan1/SJDF"
    ]
}

# Test 24: Reject trailing commas
try:
    parse_sjdf('items: [1, 2,]')
    assert False, "Trailing comma should be rejected"
except SJDFError:
    pass

# Test 25: Reject leading commas
try:
    parse_sjdf('items: [, 2]')
    assert False, "Leading comma should be rejected"
except SJDFError:
    pass

# Test 26: Reject consecutive commas
try:
    parse_sjdf('items: [1,,2]')
    assert False, "Consecutive commas should be rejected"
except SJDFError:
    pass

print("All 26 SJDF Python tests passed!")
