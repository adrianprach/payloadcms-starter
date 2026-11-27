#!/usr/bin/env bash
# Back up uploaded media files in public/media/ to backups/media/media_<timestamp>.tar.gz
#
#   scripts/backup_media.sh     back up public/media/ (default KEEP=14)
#
# Env:
#   MEDIA_DIR   source folder (default: public/media)
#   BACKUP_DIR  destination folder (default: backups/media)
#   KEEP        keep only the newest N media_*.tar.gz archives, 0 = keep all (default: 14)
set -euo pipefail

cd "$(dirname "$0")/.."

MEDIA_DIR="${MEDIA_DIR:-public/media}"
BACKUP_DIR="${BACKUP_DIR:-backups/media}"
KEEP="${KEEP:-14}"

die() { echo "Error: $*" >&2; exit 1; }

[ -d "$MEDIA_DIR" ] || die "$MEDIA_DIR does not exist; nothing to back up"
find "$MEDIA_DIR" -mindepth 1 -maxdepth 1 ! -name '.*' | grep -q . \
  || die "$MEDIA_DIR is empty; nothing to back up"

mkdir -p "$BACKUP_DIR"
stamp="$(date +%Y%m%d_%H%M%S)"
file="$BACKUP_DIR/media_${stamp}.tar.gz"
# Never overwrite an existing backup (two backups in the same second)
n=1
while [ -e "$file" ]; do
  file="$BACKUP_DIR/media_${stamp}-${n}.tar.gz"
  n=$((n + 1))
done
tmp="$file.partial"
trap 'rm -f "$tmp"' EXIT

echo "Backing up '$MEDIA_DIR' -> $file"

tar_extra=()
if tar --version 2>/dev/null | grep -qi bsdtar; then
  tar_extra+=(--no-xattrs)
fi
COPYFILE_DISABLE=1 tar "${tar_extra[@]}" --exclude='.DS_Store' --exclude='._*' -czf "$tmp" -C "$MEDIA_DIR" .

[ -s "$tmp" ] || die "media backup is empty"
mv "$tmp" "$file"
count="$(find "$MEDIA_DIR" -type f ! -name '.*' | wc -l | tr -d ' ')"
echo "Media backup OK: $file ($(du -h "$file" | cut -f1), $count files)"

# Retention: delete only timestamped media archives beyond the newest $KEEP
# (manually named archives in the same folder are never touched)
if [ "$KEEP" -gt 0 ]; then
  ls -1t "$BACKUP_DIR"/media_[0-9]*_[0-9]*.tar.gz 2>/dev/null | tail -n +"$((KEEP + 1))" | while read -r old; do
    echo "Removing old media backup: $old"
    rm -f -- "$old"
  done
fi
