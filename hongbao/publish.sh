#!/bin/sh
# Copies wish/index.html to its other addresses. All copies are the same page:
#   wish/en/      the English version
#   open/N/       starts at the opened envelope; the Binance button points here
#   open/N/en/    the same in English
# A new N keeps the Binance app from showing a cached copy.
# Usage: hongbao/publish.sh 10
set -e
cd "$(dirname "$0")"
sed -i "s#/open/[0-9][0-9]*/#/open/$1/#g" wish/index.html
mkdir -p wish/en "open/$1"
for dir in open/*/; do
  mkdir -p "${dir}en"
  cp wish/index.html "$dir"
  cp wish/index.html "${dir}en/"
done
# The English address keeps its own preview address, so a shared card stays English.
sed 's#\(property="og:url" content="[^"]*/wish/\)"#\1en/"#' wish/index.html > wish/en/index.html
