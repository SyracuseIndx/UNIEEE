#!/usr/bin/env bash
# Rebuilds index.html from the files in src/.
set -e
cd "$(dirname "$0")/src"
{ cat head.html; echo '<script>'; echo '{'; cat lib.js w1.js w2.js w3.js w4.js w5.js w6.js w7.js w8.js x1.js x2.js x3.js app.js; echo '}'; echo '</script>'; echo '</body>'; echo '</html>'; } > ../index.html
echo "Built index.html"
