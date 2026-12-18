#!/bin/bash

set -e

echo "Running SJDF JavaScript tests..."
(cd js && node test.js)

echo ""
echo "Running SJDF JavaScript serializer tests..."
(cd js && node serializer.test.js)

echo ""
echo "Running SJDF Python tests..."
(cd python && python test.py)

echo ""
echo "Running SJDF Python serializer tests..."
(cd python && python serializer_test.py)

echo ""
echo "Running shared JavaScript fixtures..."
node tests/fixtures/test.js

echo ""
echo "Running shared Python fixtures..."
python tests/fixtures/test.py

echo ""
echo "All SJDF tests passed!"