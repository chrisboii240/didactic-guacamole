#!/bin/bash
# Run: ./start-linux.sh  then the game opens at http://localhost:8080/play.html
cd "$(dirname "$0")"
( sleep 1.5; xdg-open "http://localhost:8080/play.html" >/dev/null 2>&1 ) &
python3 -m http.server 8080
