#!/usr/bin/env bash
# Back up the MongoDB database of a compose stack to backups/db/<db>_<timestamp>.archive.gz
#
#   scripts/backup_mongodb.sh                                   prod stack
#   COMPOSE_FILE=docker-compose.dev.yml scripts/backup_mongodb.sh  dev stack
#
# Env:
#   COMPOSE_FILE  compose file of the stack (default: docker-compose.yml)
#   BACKUP_DIR    where archives are written (default: backups/db)
#   KEEP          keep only the newest N archives, 0 = keep all (default: 14)
#   DB            database to dump (default: MONGO_INITDB_DATABASE of the container)
#
# Credentials are read from the starter_db container's own environment, so none are stored here.
set -euo pipefail

cd "$(dirname "$0")/.."

COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.yml}"
BACKUP_DIR="${BACKUP_DIR:-backups/db}"
KEEP="${KEEP:-14}"

dc() { docker compose -f "$COMPOSE_FILE" "$@"; }
die() { echo "Error: $*" >&2; exit 1; }

dev_running=0
if [ "$COMPOSE_FILE" = "docker-compose.yml" ] && [ -f docker-compose.dev.yml ] \
   && docker compose -f docker-compose.dev.yml ps --status running --services </dev/null 2>/dev/null | grep -qx starter_db; then
  dev_running=1
fi

if [ "$COMPOSE_FILE" = "docker-compose.yml" ] && [ ! -f .env ]; then
  if [ "$dev_running" = 1 ]; then
    die ".env is missing for production ($COMPOSE_FILE). The dev stack is running — use 'make dev-backup' to back up dev, or run 'make init' to create .env for production."
  fi
  die ".env is missing for production ($COMPOSE_FILE). Run 'make init' (or copy .env.example to .env) first."
fi

if ! dc ps --status running --services </dev/null | grep -qx starter_db; then
  if [ "$dev_running" = 1 ]; then
    die "starter_db is not running in $COMPOSE_FILE (dev starter_db IS running — did you mean 'make dev-backup'?)"
  fi
  die "starter_db is not running in $COMPOSE_FILE (start the stack first)"
fi

DB="${DB:-$(dc exec -T starter_db printenv MONGO_INITDB_DATABASE </dev/null || true)}"
[ -n "$DB" ] || die "could not determine database name; set DB=<name>"

mkdir -p "$BACKUP_DIR"
stamp="$(date +%Y%m%d_%H%M%S)"
file="$BACKUP_DIR/${DB}_${stamp}.archive.gz"
# Never overwrite an existing backup (two backups in the same second)
n=1
while [ -e "$file" ]; do
  file="$BACKUP_DIR/${DB}_${stamp}-${n}.archive.gz"
  n=$((n + 1))
done
tmp="$file.partial"
trap 'rm -f "$tmp"' EXIT

echo "Backing up '$DB' ($COMPOSE_FILE) -> $file"

# shellcheck disable=SC2016  # variables expand inside the container
dc exec -T -e DUMP_DB="$DB" starter_db sh -c '
  set --
  if [ -n "${MONGO_INITDB_ROOT_USERNAME:-}" ]; then
    set -- --username "$MONGO_INITDB_ROOT_USERNAME" \
           --password "$MONGO_INITDB_ROOT_PASSWORD" \
           --authenticationDatabase admin
  fi
  exec mongodump --quiet "$@" --db "$DUMP_DB" --archive --gzip
' </dev/null > "$tmp"

[ -s "$tmp" ] || die "backup is empty"
mv "$tmp" "$file"
echo "Backup OK: $file ($(du -h "$file" | cut -f1))"
if [ -d public/media ] && [ -n "$(ls -A public/media 2>/dev/null)" ]; then
  echo "Note: uploaded files in public/media/ are not in the DB archive; use 'make media-backup' / 'make media-restore' when migrating servers."
fi

# Retention: delete this database's archives beyond the newest $KEEP
# (backups of other databases in the same folder are never touched)
if [ "$KEEP" -gt 0 ]; then
  ls -1t "$BACKUP_DIR"/"${DB}"_[0-9]*_[0-9]*.archive.gz 2>/dev/null | tail -n +"$((KEEP + 1))" | while read -r old; do
    echo "Removing old backup: $old"
    rm -f -- "$old"
  done
fi
