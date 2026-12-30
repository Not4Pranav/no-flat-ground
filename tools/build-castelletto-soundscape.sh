#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/assets/audio"
SRC="$(mktemp -d)"
trap 'rm -rf "$SRC"' EXIT
mkdir -p "$OUT"

FS="https://cdn.freesound.org/previews"

fetch() {
  curl -fsSL --retry 3 "$1" -o "$2"
}

prep() {
  local src="$1" dst="$2" gain="${3:--21}"
  ffmpeg -hide_banner -loglevel error -y -i "$src" -vn -ar 44100 -ac 2 \
    -af "loudnorm=I=${gain}:TP=-2:LRA=7" "$dst"
}

# Seamless loop of length $4 seconds with a crossfade of $5 seconds.
make_loop() {
  local src="$1" dst="$2" off="$3" len="$4" fade="$5"
  local total
  total="$(awk "BEGIN{print $len+$fade}")"
  ffmpeg -hide_banner -loglevel error -y -ss "$off" -t "$total" -i "$src" \
    -filter_complex \
      "[0:a]asplit=2[a][b];\
       [a]atrim=0:${len},asetpts=PTS-STARTPTS,asplit=2[head][restAll];\
       [b]atrim=${len}:${total},asetpts=PTS-STARTPTS,afade=t=out:st=0:d=${fade}[tail];\
       [head]atrim=0:${fade},asetpts=PTS-STARTPTS,afade=t=in:st=0:d=${fade}[headF];\
       [restAll]atrim=${fade}:${len},asetpts=PTS-STARTPTS[rest];\
       [tail][headF]amix=inputs=2:duration=shortest:normalize=0[cross];\
       [cross][rest]concat=n=2:v=0:a=1[out]" \
    -map "[out]" -ar 32000 -ac 1 -c:a libmp3lame -b:a 48k "$dst"
}

encode_clip() {
  local src="$1" dst="$2" filter="$3"
  ffmpeg -hide_banner -loglevel error -y -i "$src" \
    -af "$filter" -ar 32000 -ac 1 -c:a libmp3lame -b:a 48k "$dst"
}

compact_music() {
  local file="$1" rate
  rate="$(ffprobe -v error -select_streams a:0 -show_entries stream=bit_rate -of default=nw=1:nk=1 "$file" || true)"
  case "$rate" in
    ''|*[!0-9]*) rate=128000 ;;
  esac
  if [ "$rate" -gt 112000 ]; then
    echo "Compacting $(basename "$file") from $rate bps to 112 kbps"
    ffmpeg -hide_banner -loglevel error -y -i "$file" -vn -ar 44100 -ac 2 \
      -c:a libmp3lame -b:a 112k "$SRC/compact.mp3"
    mv "$SRC/compact.mp3" "$file"
  fi
}

echo "Fetching CC0 Freesound recordings"
# Seagulls by the sea by TeTeNoise (CC0): harbour waves and gull ambience.
fetch "$FS/517/517678_8140496-hq.mp3" "$SRC/harbour-src.mp3"
# Toronto Ribfest 1Jul2011.WAV by geogblog (CC0): festival crowd ambience.
fetch "$FS/157/157223_2096176-hq.mp3" "$SRC/festival-src.mp3"
# Seagull single call by steaq (CC0): gull cue.
fetch "$FS/263/263786_1474204-hq.mp3" "$SRC/gull-src.mp3"
# 11-3 Tram bell by 16HPanskaWillheimova_Sara (CC0): funicular bell cue.
fetch "$FS/497/497561_10809263-hq.mp3" "$SRC/bell-src.mp3"
# Ship Horn - Fog Horn - Cruise Ship Grand Princess by coalcon (CC0): harbour horn cue.
fetch "$FS/636/636075_3320549-hq.mp3" "$SRC/horn-src.mp3"

prep "$SRC/harbour-src.mp3" "$SRC/harbour.wav"
prep "$SRC/festival-src.mp3" "$SRC/festival.wav"
prep "$SRC/gull-src.mp3" "$SRC/gull.wav"
prep "$SRC/bell-src.mp3" "$SRC/bell.wav"
prep "$SRC/horn-src.mp3" "$SRC/horn.wav"

echo "Preparing Castelletto harbour and festival ambience loops"
make_loop "$SRC/harbour.wav" "$OUT/castelletto-harbour.mp3" 25 18 1.5
make_loop "$SRC/festival.wav" "$OUT/castelletto-festival.mp3" 4 16 1.5

echo "Preparing Castelletto route cues"
ffmpeg -hide_banner -loglevel error -y -i "$SRC/gull.wav" \
  -filter_complex \
    "[0:a]aresample=44100,asplit=3[a][b][c];\
     [a]volume=1.0[a1];\
     [b]asetrate=44100*0.92,aresample=44100,atempo=1.087,volume=0.78,adelay=600|600[b1];\
     [c]asetrate=44100*1.08,aresample=44100,atempo=0.926,volume=0.88,adelay=1250|1250[c1];\
     [a1][b1][c1]amix=inputs=3:duration=longest:normalize=0,\
     apad=pad_dur=1.0,atrim=0:2.4,afade=t=in:st=0:d=0.02,afade=t=out:st=2.05:d=0.35[out]" \
  -map "[out]" -ar 32000 -ac 1 -c:a libmp3lame -b:a 48k "$OUT/castelletto-gull.mp3"

encode_clip "$SRC/bell.wav" "$OUT/castelletto-bell.mp3" "atrim=0:2.3,afade=t=out:st=2.1:d=0.2"
encode_clip "$SRC/horn.wav" "$OUT/castelletto-horn.mp3" "atrim=0:5.5,afade=t=out:st=5.1:d=0.4"

echo "Keeping original music within the preview size budget"
compact_music "$ROOT/assets/music/downhill-dash.mp3"
compact_music "$ROOT/assets/music/turbo-boost.mp3"

total="$(find "$OUT" -maxdepth 1 -type f -name 'castelletto-*.mp3' -printf '%s\n' | awk '{s+=$1} END{print s+0}')"
echo "Castelletto soundscape: $total bytes"
if [ "$total" -gt 1048576 ]; then
  echo "Soundscape pack exceeds 1 MB budget" >&2
  exit 1
fi

for name in harbour festival gull bell horn; do
  file="$OUT/castelletto-$name.mp3"
  [ -s "$file" ]
  printf '%-28s %s s\n' "$(basename "$file")" \
    "$(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "$file")"
done
find "$OUT" -maxdepth 1 -type f -name 'castelletto-*.mp3' -printf '%s %p\n' | sort -k2
echo "Done"
