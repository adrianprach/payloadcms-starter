#!/usr/bin/env bash
# Initialise this starter for a new project: project name, container prefix,
# database names, ports and production URL. Rewrites the Docker/compose files, Makefile and
# scripts in place. Safe to re-run; empty answers keep the current value.
#
#   make init                                   interactive
#   make init NAME=acme PORT=3010 DEV_PORT=3001 non-interactive
#   scripts/init_project.sh --name acme --port 3010 --dev-port 3001 --dry-run
#
# Options (all optional):
#   --name       project name: package.json, image name, dev stack name, dev DB
#   --prefix     container/service prefix, e.g. "acme" -> acme_app / acme_db
#                (default: the new name, if the name changes)
#   --port       production port (host and container)
#   --dev-port   dev port on your machine (http://localhost:<dev-port>)
#   --db         production database name (only for NEW deployments)
#   --url        production URL, e.g. https://example.com (NEXT_PUBLIC_SERVER_URL)
#   --dry-run    show what would change, write nothing
#   -y, --yes    don't ask for confirmation
set -euo pipefail

cd "$(dirname "$0")/.."

PROD=docker-compose.yml
DEV=docker-compose.dev.yml
FILES=("$PROD" "$DEV" Makefile package.json scripts/backup_mongodb.sh scripts/restore_mongodb.sh scripts/deploy.sh)

die() { echo "Error: $*" >&2; exit 1; }
first_match() { perl -ne "if (/$2/) { print \$1; exit }" "$1"; }

# ---- current values
cur_name=$(first_match package.json '"name":\s*"([^"]+)"')
cur_prefix=$(first_match "$PROD" 'container_name:\s*(\S+)_app')
cur_port=$(first_match "$PROD" '^\s*PORT:\s*(\d+)')
cur_dev_port=$(first_match "$DEV" "^\s*- '(\d+):3000'")
cur_db=$(first_match "$PROD" 'MONGO_INITDB_DATABASE:\s*(\S+)')
cur_url=$(first_match "$PROD" 'NEXT_PUBLIC_SERVER_URL:\s*(\S+)')
for v in cur_name cur_prefix cur_port cur_dev_port cur_db cur_url; do
  [ -n "${!v}" ] || die "could not read current ${v#cur_} (files changed by hand?)"
done

# ---- args (Makefile passes empty strings for unset vars)
name="" prefix="" port="" dev_port="" db="" url="" dry_run=0 yes=0 any_arg=0
while [ $# -gt 0 ]; do
  case "$1" in
    --name) name="${2:-}"; shift ;;
    --prefix) prefix="${2:-}"; shift ;;
    --port) port="${2:-}"; shift ;;
    --dev-port) dev_port="${2:-}"; shift ;;
    --db) db="${2:-}"; shift ;;
    --url) url="${2:-}"; shift ;;
    --dry-run) dry_run=1 ;;
    -y|--yes) yes=1 ;;
    -h|--help) sed -n '2,22p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    *) die "unknown option: $1 (see --help)" ;;
  esac
  shift
done
[ -n "$name$prefix$port$dev_port$db$url" ] && any_arg=1

echo "Current setup:"
printf '  %-12s %s\n' name "$cur_name" prefix "$cur_prefix" port "$cur_port" dev-port "$cur_dev_port" db "$cur_db" url "$cur_url"
echo

ask() { # ask <var> <label> <default>
  local reply
  read -r -p "$2 [$3]: " reply
  printf -v "$1" '%s' "${reply:-$3}"
}

if [ "$any_arg" = 0 ] && [ -t 0 ]; then
  ask name "Project name" "$cur_name"
  def_prefix=$cur_prefix; [ "$name" != "$cur_name" ] && def_prefix=$name
  ask prefix "Container prefix (<prefix>_app, <prefix>_db)" "$def_prefix"
  ask port "Production port" "$cur_port"
  ask dev_port "Dev port (localhost)" "$cur_dev_port"
  ask db "Production database name" "$cur_db"
  ask url "Production URL" "$cur_url"
  echo
fi

name=${name:-$cur_name}
if [ -z "$prefix" ]; then
  if [ "$name" != "$cur_name" ]; then prefix=$name; else prefix=$cur_prefix; fi
fi
port=${port:-$cur_port}
dev_port=${dev_port:-$cur_dev_port}
db=${db:-$cur_db}
url=${url:-$cur_url}
url=${url%/}

# ---- validate
[[ $name =~ ^[a-z0-9][a-z0-9-]*$ ]] || die "name must be lowercase letters, digits and '-' (got '$name')"
[[ $prefix =~ ^[a-z0-9][a-z0-9-]*$ ]] || die "prefix must be lowercase letters, digits and '-' (got '$prefix')"
[[ $db =~ ^[A-Za-z0-9_-]+$ ]] || die "db must be letters, digits, '_' or '-' (got '$db')"
[[ $url =~ ^https?://[A-Za-z0-9.-]+(:[0-9]+)?$ ]] || die "url must look like https://example.com (got '$url')"
for p in "$port" "$dev_port"; do
  [[ $p =~ ^[0-9]+$ ]] && [ "$p" -ge 1 ] && [ "$p" -le 65535 ] || die "invalid port '$p'"
done
case "$dev_port" in 27017|27018) die "dev port $dev_port clashes with MongoDB" ;; esac
case "$port" in 27017|27018) die "port $port clashes with MongoDB" ;; esac
dev_db=${name//-/_}

if [ "$name$prefix$port$dev_port$db$url" = "$cur_name$cur_prefix$cur_port$cur_dev_port$cur_db$cur_url" ]; then
  echo "Nothing to change."; exit 0
fi

echo "New setup:"
printf '  %-12s %s -> %s\n' \
  name "$cur_name" "$name" \
  prefix "$cur_prefix" "$prefix  (${prefix}_app, ${prefix}_db)" \
  port "$cur_port" "$port" \
  dev-port "$cur_dev_port" "$dev_port  (http://localhost:$dev_port)" \
  db "$cur_db" "$db" \
  url "$cur_url" "$url"
echo

if [ "$prefix" != "$cur_prefix" ] && command -v docker >/dev/null 2>&1 \
   && docker ps --format '{{.Names}}' 2>/dev/null | grep -qE "^${cur_prefix}_(app|db)$|${cur_prefix}_(app|db)-[0-9]+$"; then
  echo "WARNING: containers with prefix '${cur_prefix}_' are running."
  echo "         Stop them first (make down / make dev-down), or they will be left behind."
  echo "         Database files in ./.data/db and the dev volume are kept either way."
  echo
fi
if [ "$db" != "$cur_db" ]; then
  echo "NOTE: changing the production database name points the app at a NEW, empty"
  echo "      database. Only do this for a fresh deployment (or restore a backup after)."
  echo
fi

if [ "$dry_run" = 1 ]; then
  echo "(dry run, nothing written)"; exit 0
fi
if [ "$yes" = 0 ] && [ -t 0 ]; then
  read -r -p "Apply these changes? [y/N] " ok
  [[ $ok =~ ^[Yy]$ ]] || die "aborted"
fi

# ---- rewrite
export cur_prefix prefix name port dev_port db dev_db cur_db url

# prefix: service names, container names, DB hostnames, Makefile/scripts
perl -pi -e 's/\b\Q$ENV{cur_prefix}\E_(app|db)\b/$ENV{prefix}_$1/g' "${FILES[@]}"

# package.json name
perl -pi -e 's/^(\s*"name":\s*")[^"]+(")/$1$ENV{name}$2/ if $. < 5' package.json

# prod: image, port, URL
perl -pi -e '
  s/^(\s*image:\s*)(?!mongo)[^\s:]+:latest/$1$ENV{name}:latest/;
  s/^(\s*PORT:\s*)\d+/$1$ENV{port}/;
  s/^(\s*- )\x27\d+:\d+\x27\s*$/$1\x27$ENV{port}:$ENV{port}\x27\n/;
  s{^(\s*NEXT_PUBLIC_SERVER_URL:\s*)\S+}{$1$ENV{url}};
' "$PROD"

# prod: database name
perl -pi -e '
  s/^(\s*MONGO_INITDB_DATABASE:\s*)\S+/$1$ENV{db}/;
  s{(:27017/)\Q$ENV{cur_db}\E\b}{$1$ENV{db}};
' "$PROD"
perl -pi -e 's/\b\Q$ENV{cur_db}\E(_\d{8}_\d{6}\.archive\.gz)/$ENV{db}$1/' Makefile

# dev: stack name, port, URL, database
perl -pi -e '
  s/^name:\s*\S+/name: $ENV{name}-dev/;
  s/^(\s*- )\x27\d+:3000\x27/$1\x27$ENV{dev_port}:3000\x27/;
  s{(NEXT_PUBLIC_SERVER_URL:\s*http://localhost:)\d+}{$1$ENV{dev_port}};
  s{(DATABASE_URL:\s*mongodb://.*:27017/)[^\s?]+}{$1$ENV{dev_db}};
  s/^(\s*MONGO_INITDB_DATABASE:\s*)\S+/$1$ENV{dev_db}/;
' "$DEV"
perl -pi -e 's{(http://localhost:)\d+}{$1$ENV{dev_port}}' Makefile

# ---- verify (dummy values stand in for secrets that normally come from .env)
if command -v docker >/dev/null 2>&1; then
  made_env=0
  if [ ! -e .env ]; then : > .env; made_env=1; fi
  for f in "$PROD" "$DEV"; do
    if ! MONGO_ROOT_USERNAME=check MONGO_ROOT_PASSWORD=check docker compose -f "$f" config -q; then
      [ "$made_env" = 1 ] && rm -f .env
      die "$f is invalid after rewrite"
    fi
  done
  [ "$made_env" = 1 ] && rm -f .env
fi

echo "Done. Changed files:"
git status --short -- "${FILES[@]}" 2>/dev/null || true
echo
echo "Next: make dev   (http://localhost:$dev_port)   |   on the server: make deploy"
