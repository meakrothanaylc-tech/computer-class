#!/bin/bash
DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$DIR"

echo "=========================================="
echo "    WE MADE FOR MORE - Starting App...    "
echo "=========================================="

if ! nc -z localhost 8000 2>/dev/null; then
    python3 -m http.server 8000 > /dev/null 2>&1 &
    sleep 1
fi

open http://localhost:8000
