#!/usr/bin/env bash
# Chiude un reel: render con motion blur, effetti sonori, mix, file finale, copia per il telefono e copia 720p per Instagram (<7 MB).
# Uso: bash tools/finish.sh 13 paper "parola:kind,parola#2:kind"
set -e
R=$1; STYLE=$2; EXTRA=$3
cd "$(dirname "$0")/../reel-$R"
export PYTHONUTF8=1
python build.py
node ../tools/check_text.mjs reel.html
BLUR=2 node ../tools/render.mjs reel.html v.mp4 30
node ../tools/events.mjs reel.html > events.json
python ../tools/sfx.py events.json sfx.wav --style "$STYLE" --extra "$EXTRA"
python ../tools/duck.py vo sfx.wav sfx_duck.wav "${FXGAIN:-0.75}" "${FXMARGIN:-10}"
python ../tools/mixfx.py vo sfx_duck.wav mix_fx.wav 1
ffmpeg -y -loglevel error -i v.mp4 -i mix_fx.wav -map 0:v -map 1:a -c:v libx264 -crf 21 -maxrate 12M -bufsize 24M -pix_fmt yuv420p -af "loudnorm=I=-14:TP=-1.5:LRA=11" -ar 44100 -c:a aac -b:a 192k -movflags +faststart -shortest reel-$R.mp4
ffmpeg -y -loglevel error -i reel-$R.mp4 -c:v libx264 -b:v 4M -maxrate 4M -bufsize 8M -pix_fmt yuv420p -c:a copy -movflags +faststart reel-$R-telefono.mp4
DU=$(ffprobe -v error -show_entries format=duration -of csv=p=0 reel-$R.mp4)
VB=$(python -c "print(int(6.9*8e6/$DU - 140e3))")
ffmpeg -y -loglevel error -i reel-$R.mp4 -vf scale=720:1280:flags=lanczos -c:v libx264 -preset slow -b:v $VB -pass 1 -passlogfile p$R -an -f null -
ffmpeg -y -loglevel error -i reel-$R.mp4 -vf scale=720:1280:flags=lanczos -c:v libx264 -preset slow -b:v $VB -pass 2 -passlogfile p$R -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart reel-$R-ig.mp4
rm -f p$R*.log* v.mp4
echo "FATTO reel-$R $(stat -c %s reel-$R-ig.mp4)"
