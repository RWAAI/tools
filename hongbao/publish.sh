#!/bin/sh
# Copies wish/index.html to its other addresses. All copies are the same page:
#   wish/en/      the English version
#   open/N/       starts at the opened envelope; the Binance button points here
#   web/N/        starts opened with one button; the web button opens it in Chrome or Safari
#   open/N/en/, web/N/en/   the same in English
# A new N keeps the Binance app from showing a cached copy.
# Usage: hongbao/publish.sh 10
set -e
cd "$(dirname "$0")"
sed -i -e "s#/open/[0-9][0-9]*/#/open/$1/#g" -e "s#/web/[0-9][0-9]*/#/web/$1/#g" wish/index.html
# English pages get their own preview address, image and image description.
english() {
  sed -e 's#\(property="og:url" content="[^"]*/wish/\)"#\1en/"#' \
    -e 's#cover-v7\.jpg#cover-v7-en.jpg#g' \
    -e 's#\(property="og:image:alt" content="\)[^"]*"#\12027 New Year red packet cover, a bStocks red packet for you"#' \
    wish/index.html > "$1/index.html"
}
mkdir -p wish/en "open/$1" "web/$1"
english wish/en
for dir in open/*/ web/*/; do
  mkdir -p "${dir}en"
  cp wish/index.html "$dir"
  english "${dir}en"
done
