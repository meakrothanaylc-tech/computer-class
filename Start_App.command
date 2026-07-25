#!/bin/bash
DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$DIR"

export PATH="/usr/bin:/bin:/usr/sbin:/sbin:/usr/local/bin:$PATH"

echo "=========================================="
echo "    WE MADE FOR MORE - Starting App...    "
echo "=========================================="

if ! nc -z localhost 8000 2>/dev/null; then
    echo "Starting local server on port 8000..."
    python3 -m http.server 8000 > /dev/null 2>&1 &
    sleep 1
fi

echo "Opening App in Browser..."
open http://localhost:8000
