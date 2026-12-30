#!/bin/sh
# Copy the red envelope page to a new /open/<version>/ address, which the
# "在 Binance App 中打开" button opens. A new number keeps the Binance browser
# from showing a cached copy. Usage: hongbao/publish.sh 8
set -e
cd "$(dirname "$0")"
sed -i "s#/open/[0-9][0-9]*/#/open/$1/#g" wish/index.html
mkdir -p "open/$1"
for dir in open/*/; do cp wish/index.html "$dir"; done
