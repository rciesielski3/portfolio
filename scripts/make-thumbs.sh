#!/usr/bin/env bash
# Builds the card thumbnails for /courses. Requires ImageMagick (`brew install imagemagick`).
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p public/images/thumbs

node -e 'for (const c of require("./public/data/certifications.json")) if (c.image.endsWith(".webp")) console.log(c.image)' |
  while read -r image; do
    out="public/images/thumbs/$(basename "$image")"
    # Skip up-to-date files so reruns do not rewrite unchanged binaries.
    [[ -f "$out" && ! "public/$image" -nt "$out" ]] && continue
    magick "public/$image" -resize '480x320>' -quality 85 -define webp:method=6 "$out"
  done
