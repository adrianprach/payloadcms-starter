#!/usr/bin/env bash
# Restore a media archive into public/media/ (replaces existing files) and fix
# container ownership when the app container is running.
#
#   scripts/restore_media.sh                 pick an archive interactively
#   scripts/restore_media.sh <archive.tar.gz> restore a specific archive
#
# Accepts both archive layouts:
#   - files at archive root (made by scripts/backup_media.sh)
#   - files nested under media/ (made by `tar -czf ... -C public media`)
#
# A safety backup of the current media directory is taken first when non-empty.
#
# Env:
#   MEDIA_DIR     target folder (default: public/media)
#   BACKUP_DIR    where archives live (default: backups/media)
#   COMPOSE_FILE  compose file to detect starter_app (auto-detects prod/dev if unset)
#   FORCE=1       skip the confirmation prompt
set -euo pipefail

cd "$(dirname "$0")/.."

MEDIA_DIR="${MEDIA_DIR:-public/media}"
BACKUP_DIR="${BACKUP_DIR:-backups/media}"
COMPOSE_FILE="${COMPOSE_FILE:-}"
FORCE="${FORCE:-0}"

die() { echo "Error: $*" >&2; exit 1; }

# ---- pick the archive
src="${1:-}"
if [ -z "$src" ]; then
  [ -d "$BACKUP_DIR" ] || die "no media backup directory at $BACKUP_DIR"
  choices=()
  while IFS= read -r line; do choices+=("$line"); done \
    < <(ls -1t "$BACKUP_DIR" 2>/dev/null | grep -E '\.(tar\.gz|tgz)$' | grep -v '\.partial$' || true)
  [ "${#choices[@]}" -gt 0 ] || die "no media archives found in $BACKUP_DIR"
  echo "Available media backups (newest first):"
  PS3="Restore which archive? "
  choice=""
  select choice in "${choices[@]}"; do
    [ -n "$choice" ] && break
    echo "Invalid selection."
  done
  [ -n "$choice" ] || die "no backup selected"
  src="$BACKUP_DIR/$choice"
fi
[ -f "$src" ] || die "media backup not found: $src"

# ---- validate archive before modifying anything
gzip -t "$src" && tar -tzf "$src" >/dev/null || die "corrupt or invalid tar.gz archive: $src"

first_entry="$(tar -tzf "$src" | grep -vE '^\./?$' | head -n1 || true)"
has_media_prefix=0
if [[ "$first_entry" == media/* || "$first_entry" == ./media/* || "$first_entry" == "media" || "$first_entry" == "./media" ]]; then
  has_media_prefix=1
fi

# ---- detect running starter_app (only when targeting public/media)
app_compose=""
if [ "$MEDIA_DIR" = "public/media" ] && command -v docker >/dev/null 2>&1; then
  candidates=()
  if [ -n "$COMPOSE_FILE" ]; then
    candidates+=("$COMPOSE_FILE")
  else
    [ -f docker-compose.yml ] && [ -f .env ] && candidates+=("docker-compose.yml")
    [ -f docker-compose.dev.yml ] && candidates+=("docker-compose.dev.yml")
  fi
  for cf in "${candidates[@]}"; do
    if docker compose -f "$cf" ps --status running --services </dev/null 2>/dev/null | grep -qx starter_app; then
      app_compose="$cf"
      break
    fi
  done
fi

# ---- confirm
echo
echo "  Media backup:  $src"
echo "  Target dir:    $MEDIA_DIR"
[ -n "$app_compose" ] && echo "  Container:     starter_app ($app_compose) — will fix nextjs:nodejs ownership"
echo "  All current files in '$MEDIA_DIR' will be REPLACED."
echo
if [ "$FORCE" != "1" ]; then
  read -r -p "Continue? [y/N] " answer || answer=""
  [[ "$answer" =~ ^[Yy]([Ee][Ss])?$ ]] || die "aborted"
fi

# ---- safety backup first
if [ -d "$MEDIA_DIR" ] && find "$MEDIA_DIR" -mindepth 1 -maxdepth 1 ! -name '.*' | grep -q .; then
  echo "Taking a safety backup of current $MEDIA_DIR..."
  MEDIA_DIR="$MEDIA_DIR" BACKUP_DIR="$BACKUP_DIR" KEEP=0 scripts/backup_media.sh
fi

# ---- restore
if [ -n "$app_compose" ]; then
  echo "Restoring media -> $MEDIA_DIR (via starter_app in $app_compose)..."
  extract_dir="/app/public/media"
  [ "$has_media_prefix" = 1 ] && extract_dir="/app/public"
  docker compose -f "$app_compose" exec -T -u root -e EXTRACT_DIR="$extract_dir" starter_app sh -c '
    set -e
    mkdir -p /app/public/media
    find /app/public/media -mindepth 1 -maxdepth 1 ! -name ".*" -exec rm -rf {} +
    tar -xzof - -C "$EXTRACT_DIR"
    if id nextjs >/dev/null 2>&1; then
      chown -R nextjs:nodejs /app/public/media
    fi
  ' < "$src"
else
  echo "Restoring media -> $MEDIA_DIR..."
  mkdir -p "$MEDIA_DIR"
  find "$MEDIA_DIR" -mindepth 1 -maxdepth 1 ! -name '.*' -exec rm -rf {} +
  if [ "$has_media_prefix" = 1 ]; then
    if [ "$(basename "$MEDIA_DIR")" = "media" ]; then
      tar -xzf "$src" -C "$(dirname "$MEDIA_DIR")"
    else
      tar -xzf "$src" --strip-components=1 -C "$MEDIA_DIR"
    fi
  else
    tar -xzf "$src" -C "$MEDIA_DIR"
  fi
fi

count="$(find "$MEDIA_DIR" -type f ! -name '.*' | wc -l | tr -d ' ')"
echo "Media restore OK: $count files in $MEDIA_DIR"
