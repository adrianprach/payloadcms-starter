#!/usr/bin/env bash
# Restore a backup into the MongoDB database of a compose stack (replaces it).
#
#   scripts/restore_mongodb.sh                     pick a backup from a list
#   scripts/restore_mongodb.sh <file-or-dir>       restore a specific backup
#   COMPOSE_FILE=docker-compose.dev.yml scripts/restore_mongodb.sh   into dev
#
# Accepts both formats:
#   - <db>_<timestamp>.archive.gz   (made by backup_mongodb.sh)
#   - <db>_<timestamp>/             (old mongodump --out folders, must be inside backups/db)
#
# A backup made from another database name (e.g. prod -> dev) is renamed on the fly.
# A safety backup of the current data is taken first.
#
# Env:
#   COMPOSE_FILE  compose file of the stack (default: docker-compose.yml)
#   BACKUP_DIR    where backups live (default: backups/db)
#   DB            target database (default: MONGO_INITDB_DATABASE of the container)
#   FORCE=1       skip the confirmation prompt
set -euo pipefail

cd "$(dirname "$0")/.."

COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.yml}"
BACKUP_DIR="${BACKUP_DIR:-backups/db}"

dc() { docker compose -f "$COMPOSE_FILE" "$@"; }
die() { echo "Error: $*" >&2; exit 1; }

dev_running=0
if [ "$COMPOSE_FILE" = "docker-compose.yml" ] && [ -f docker-compose.dev.yml ] \
   && docker compose -f docker-compose.dev.yml ps --status running --services </dev/null 2>/dev/null | grep -qx starter_db; then
  dev_running=1
fi

if [ "$COMPOSE_FILE" = "docker-compose.yml" ] && [ ! -f .env ]; then
  if [ "$dev_running" = 1 ]; then
    die ".env is missing for production ($COMPOSE_FILE). The dev stack is running — use 'make dev-restore FILE=...' to restore into dev, or run 'make init' to create .env for production."
  fi
  die ".env is missing for production ($COMPOSE_FILE). Run 'make init' (or copy .env.example to .env) first."
fi

if ! dc ps --status running --services </dev/null | grep -qx starter_db; then
  if [ "$dev_running" = 1 ]; then
    die "starter_db is not running in $COMPOSE_FILE (dev starter_db IS running — did you mean 'make dev-restore FILE=...'?)"
  fi
  die "starter_db is not running in $COMPOSE_FILE (start the stack first)"
fi

DB="${DB:-$(dc exec -T starter_db printenv MONGO_INITDB_DATABASE </dev/null || true)}"
[ -n "$DB" ] || die "could not determine target database; set DB=<name>"

# ---- pick the backup
src="${1:-}"
if [ -z "$src" ]; then
  [ -d "$BACKUP_DIR" ] || die "no backup directory at $BACKUP_DIR"
  choices=()
  while IFS= read -r line; do choices+=("$line"); done \
    < <(ls -1t "$BACKUP_DIR" | grep -v '\.partial$' || true)
  [ "${#choices[@]}" -gt 0 ] || die "no backups found in $BACKUP_DIR"
  echo "Available backups (newest first):"
  PS3="Restore which backup? "
  choice=""
  select choice in "${choices[@]}"; do
    [ -n "$choice" ] && break
    echo "Invalid selection."
  done
  [ -n "$choice" ] || die "no backup selected"
  src="$BACKUP_DIR/$choice"
fi
src="${src%/}"
[ -e "$src" ] || die "backup not found: $src"

# ---- work out the source database name
if [ -f "$src" ]; then
  kind=archive
  name="$(basename "$src")"
  src_db="${name%.archive.gz}"
  src_db="${src_db%_[0-9]*_[0-9]*}"
else
  kind=dir
  # old format: <backup>/<db>/*.bson
  src_db="$(find "$src" -mindepth 1 -maxdepth 1 -type d -exec basename {} \; | head -n1)"
  case "$(cd "$src/.." && pwd)" in
    "$(cd "$BACKUP_DIR" && pwd)") ;;
    *) die "folder backups must be inside $BACKUP_DIR (it is mounted into the container)" ;;
  esac
fi
[ -n "$src_db" ] || die "could not determine source database from $src"

# ---- confirm
echo
echo "  Backup:  $src  (database '$src_db')"
echo "  Target:  database '$DB' in $COMPOSE_FILE"
echo "  All current data in '$DB' will be REPLACED."
echo
if [ "${FORCE:-0}" != "1" ]; then
  read -r -p "Type the target database name ($DB) to continue: " answer || answer=""
  [ "$answer" = "$DB" ] || die "aborted"
fi

# ---- safety backup first
echo "Taking a safety backup of the current data..."
COMPOSE_FILE="$COMPOSE_FILE" BACKUP_DIR="$BACKUP_DIR" KEEP=0 DB="$DB" scripts/backup_mongodb.sh

# ---- restore
# shellcheck disable=SC2016  # variables expand inside the container
restore_sh='
  set --
  if [ -n "${MONGO_INITDB_ROOT_USERNAME:-}" ]; then
    set -- --username "$MONGO_INITDB_ROOT_USERNAME" \
           --password "$MONGO_INITDB_ROOT_PASSWORD" \
           --authenticationDatabase admin
  fi
  # Drop the target first so collections that are not in the backup are removed
  # too (a safety backup was just taken).
  mongosh --quiet "$@" "$DST_DB" --eval "db.dropDatabase()" </dev/null >/dev/null
  exec mongorestore --quiet "$@" --drop \
    --nsInclude="$SRC_DB.*" --nsFrom="$SRC_DB.*" --nsTo="$DST_DB.*" $SOURCE
'

echo "Restoring '$src_db' -> '$DB'..."
if [ "$kind" = archive ]; then
  dc exec -T -e SRC_DB="$src_db" -e DST_DB="$DB" -e SOURCE="--archive --gzip" \
    starter_db sh -c "$restore_sh" < "$src"
else
  dc exec -T -e SRC_DB="$src_db" -e DST_DB="$DB" -e SOURCE="/backups/db/$(basename "$src")" \
    starter_db sh -c "$restore_sh" </dev/null
fi

echo "Restore OK."

# Prod caches rendered pages inside the app container; recreate it so pages
# are re-rendered from the restored data.
if [ "$COMPOSE_FILE" = "docker-compose.yml" ] && dc ps --status running --services </dev/null | grep -qx starter_app; then
  echo "Recreating starter_app to clear cached pages..."
  dc up -d --no-deps --force-recreate starter_app
fi
