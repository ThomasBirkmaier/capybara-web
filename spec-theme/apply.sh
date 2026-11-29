#!/bin/sh
# Dresses the specification's HTML export (ReqSeq) in the docs' theme: copies the two fonts next to
# its stylesheets and appends the docs' capybara.css plus spec-extra.css to its last stylesheet.
# Usage: spec-theme/apply.sh <export folder>
set -eu
here=$(cd "$(dirname "$0")" && pwd)
out="$1"
test -f "$out/assets/reqseq.css" || { echo "no ReqSeq export in $out" >&2; exit 1; }
mkdir -p "$out/assets/fonts"
cp "$here/../docs-site/src/fonts/"*.woff2 "$out/assets/fonts/"
# viewport-fit=cover, as in the docs, so the header covers the strip under iOS Safari's status bar
find "$out" -name '*.html' -exec sed -i.bak 's#<meta name="viewport" content="width=device-width, initial-scale=1">#<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">#' {} +
find "$out" -name '*.html.bak' -delete
{
  printf '\n/* Capybara theme (capybara-web/spec-theme) */\n'
  sed 's#\.\./fonts/#fonts/#g' "$here/../docs-site/src/styles/capybara.css"
  cat "$here/spec-extra.css"
} >> "$out/assets/reqseq.css"
