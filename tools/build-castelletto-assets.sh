#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/assets/phone/gen"
TEX="$OUT/tex"
SRC="$(mktemp -d)"
trap 'rm -rf "$SRC"' EXIT
mkdir -p "$TEX"

PH="https://dl.polyhaven.org/file/ph-assets"

fetch() {
  curl -fsSL --retry 3 "$1" -o "$2"
}

# Fetch the 1k JPG maps for one Poly Haven CC0 texture asset.
ph_tex() {
  local id="$1"
  fetch "$PH/Textures/jpg/1k/$id/${id}_diff_1k.jpg" "$SRC/$id-diff.jpg"
  fetch "$PH/Textures/jpg/1k/$id/${id}_nor_gl_1k.jpg" "$SRC/$id-nor.jpg"
  fetch "$PH/Textures/jpg/1k/$id/${id}_arm_1k.jpg" "$SRC/$id-arm.jpg"
  fetch "$PH/Textures/jpg/1k/$id/${id}_disp_1k.jpg" "$SRC/$id-disp.jpg"
}

to_png() {
  local src="$1" dst="$2" size="$3"
  shift 3
  convert "$src" -resize "${size}x${size}" -strip "$@" "$dst"
}

encode_webp() {
  local png="$1" dst="$2" q="$3"
  shift 3
  cwebp -quiet -q "$q" -m 6 "$@" "$png" -o "$dst"
}

albedo() {
  local src="$1" dst="$2" png
  png="$(mktemp "$SRC/XXXXXX.png")"
  to_png "$src" "$png" 512
  encode_webp "$png" "$dst" 78
}

normal() {
  local src="$1" dst="$2" png
  png="$(mktemp "$SRC/XXXXXX.png")"
  to_png "$src" "$png" 512
  encode_webp "$png" "$dst" 82
}

orm() {
  local src="$1" dst="$2" png
  png="$(mktemp "$SRC/XXXXXX.png")"
  to_png "$src" "$png" 256
  encode_webp "$png" "$dst" 76
}

height() {
  local src="$1" dst="$2" png
  png="$(mktemp "$SRC/XXXXXX.png")"
  to_png "$src" "$png" 256 -colorspace Gray
  encode_webp "$png" "$dst" 74
}

# Packed PACKED_HEIGHT map: R=AO, G=roughness, B=metal (from ARM), A=height.
ormh() {
  local arm="$1" disp="$2" dst="$3" apng dpng opng
  apng="$(mktemp "$SRC/XXXXXX.png")"
  dpng="$(mktemp "$SRC/XXXXXX.png")"
  opng="$(mktemp "$SRC/XXXXXX.png")"
  to_png "$arm" "$apng" 256
  to_png "$disp" "$dpng" 256 -colorspace Gray
  convert "$apng" "$dpng" -alpha off -compose CopyOpacity -composite -strip "$opng"
  encode_webp "$opng" "$dst" 76 -alpha_q 88
}

aged() {
  local src="$1" dst="$2" png
  png="$(mktemp "$SRC/XXXXXX.png")"
  to_png "$src" "$png" 512 -modulate 80,62
  encode_webp "$png" "$dst" 76
}

echo "Sky panorama: Belvedere HDRI by Greg Zaal and Rico Cilliers"
fetch "$PH/HDRIs/extra/Tonemapped%20JPG/belvedere.jpg" "$SRC/belvedere.jpg"
convert "$SRC/belvedere.jpg" -resize 768x384! -strip "$SRC/sky.png"
encode_webp "$SRC/sky.png" "$OUT/sky-castelletto.webp" 80

echo "Golden-hour sky panorama: Venice Sunset HDRI by Greg Zaal"
fetch "$PH/HDRIs/extra/Tonemapped%20JPG/venice_sunset.jpg" "$SRC/venice_sunset.jpg"
convert "$SRC/venice_sunset.jpg" -resize 768x384! -strip "$SRC/sky-golden.png"
encode_webp "$SRC/sky-golden.png" "$OUT/sky-castelletto-golden.webp" 80

echo "Plastered Wall (material 2)"
ph_tex plastered_wall
albedo "$SRC/plastered_wall-diff.jpg" "$TEX/plaster.webp"
normal "$SRC/plastered_wall-nor.jpg" "$TEX/plaster-n.webp"
ormh "$SRC/plastered_wall-arm.jpg" "$SRC/plastered_wall-disp.jpg" "$TEX/plaster-ormh.webp"

echo "Large Sandstone Blocks (material 1)"
ph_tex large_sandstone_blocks
albedo "$SRC/large_sandstone_blocks-diff.jpg" "$TEX/stone.webp"
normal "$SRC/large_sandstone_blocks-nor.jpg" "$TEX/stone-n.webp"
orm "$SRC/large_sandstone_blocks-arm.jpg" "$TEX/stone-orm.webp"
height "$SRC/large_sandstone_blocks-disp.jpg" "$TEX/stone-h.webp"

echo "Old Planks 02 (material 5)"
ph_tex old_planks_02
albedo "$SRC/old_planks_02-diff.jpg" "$TEX/wood.webp"
normal "$SRC/old_planks_02-nor.jpg" "$TEX/wood-n.webp"
orm "$SRC/old_planks_02-arm.jpg" "$TEX/wood-orm.webp"
height "$SRC/old_planks_02-disp.jpg" "$TEX/wood-h.webp"

echo "Cobblestone Embedded Asphalt (material 14)"
ph_tex cobblestone_embedded_asphalt
albedo "$SRC/cobblestone_embedded_asphalt-diff.jpg" "$TEX/road.webp"
normal "$SRC/cobblestone_embedded_asphalt-nor.jpg" "$TEX/road-n.webp"
ormh "$SRC/cobblestone_embedded_asphalt-arm.jpg" "$SRC/cobblestone_embedded_asphalt-disp.jpg" "$TEX/road-ormh.webp"
aged "$SRC/cobblestone_embedded_asphalt-diff.jpg" "$TEX/road-aged.webp"
cp "$TEX/road-n.webp" "$TEX/road-aged-n.webp"
cp "$TEX/road-ormh.webp" "$TEX/road-aged-ormh.webp"

echo "Roof Slates 02 (material 15)"
ph_tex roof_slates_02
albedo "$SRC/roof_slates_02-diff.jpg" "$TEX/roof.webp"
normal "$SRC/roof_slates_02-nor.jpg" "$TEX/roof-n.webp"
ormh "$SRC/roof_slates_02-arm.jpg" "$SRC/roof_slates_02-disp.jpg" "$TEX/roof-ormh.webp"
aged "$SRC/roof_slates_02-diff.jpg" "$TEX/roof-aged.webp"
cp "$TEX/roof-n.webp" "$TEX/roof-aged-n.webp"
cp "$TEX/roof-ormh.webp" "$TEX/roof-aged-ormh.webp"

echo "Cobblestone Floor 08 (material 16)"
ph_tex cobblestone_floor_08
albedo "$SRC/cobblestone_floor_08-diff.jpg" "$TEX/cobble.webp"
normal "$SRC/cobblestone_floor_08-nor.jpg" "$TEX/cobble-n.webp"
orm "$SRC/cobblestone_floor_08-arm.jpg" "$TEX/cobble-orm.webp"
height "$SRC/cobblestone_floor_08-disp.jpg" "$TEX/cobble-h.webp"

# Verify the packed map kept its alpha channel.
dwebp -quiet "$TEX/plaster-ormh.webp" -o "$SRC/check.png"
identify -format '%[channels]' "$SRC/check.png" | grep -q 'a'

total="$(find "$OUT" -type f -name '*.webp' -printf '%s\n' | awk '{s+=$1} END{print s+0}')"
echo "Castelletto asset pack: $total bytes"
if [ "$total" -gt 2621440 ]; then
  echo "Asset pack exceeds 2.5 MB budget" >&2
  exit 1
fi

echo "Updating index.html asset-sizes manifest"
python3 - <<'PY' "$ROOT/index.html" "$ROOT/assets/phone"
import json
import os
import re
import sys

html_path, phone_dir = sys.argv[1], sys.argv[2]
with open(html_path, encoding='utf-8') as fh:
    html = fh.read()
match = re.search(r'(<script type="application/json" id="asset-sizes">)(.*?)(</script>)', html, re.S)
if not match:
    raise SystemExit('asset-sizes manifest not found')
sizes = json.loads(match.group(2))
for key in list(sizes):
    if key.startswith('phone/gen/'):
        del sizes[key]
gen_dir = os.path.join(phone_dir, 'gen')
for root, _, files in os.walk(gen_dir):
    for name in sorted(files):
        if not name.endswith('.webp'):
            continue
        full = os.path.join(root, name)
        rel = os.path.relpath(full, phone_dir).replace(os.sep, '/')
        sizes['phone/' + rel] = os.path.getsize(full)
html = html[:match.start(2)] + json.dumps(sizes, separators=(',', ':'), sort_keys=True) + html[match.end(2):]
with open(html_path, 'w', encoding='utf-8') as fh:
    fh.write(html)
print('manifest entries for phone/gen:', sum(1 for k in sizes if k.startswith('phone/gen/')))
PY

find "$OUT" -type f -name '*.webp' -printf '%s %p\n' | sort -k2
echo "Done"
