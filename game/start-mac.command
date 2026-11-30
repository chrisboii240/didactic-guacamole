#!/bin/bash
# Double-click to play Hellbound on a Mac. Opens http://localhost:8080/play.html
cd "$(dirname "$0")"
echo "Starting Hellbound at http://localhost:8080/play.html (close this window to stop)"
( sleep 1.5; open "http://localhost:8080/play.html" ) &
python3 -m http.server 8080
