#!/usr/bin/env bash
# Initialise this starter for a project and configure .env: project name,
# container prefix, database names, ports, production URL, and required .env
# secrets/credentials (creates .env from .env.example or fills missing keys).
# Rewrites Docker/compose files, Makefile, scripts, and .env in place. Safe to
# re-run; empty answers keep current values or auto-generate missing secrets.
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
#   --skip-env   do not create or modify .env
#   --dry-run    show what would change, write nothing
#   -y, --yes    don't ask for confirmation (auto-generates missing secrets)
#
set -euo pipefail

cd "$(dirname "$0")/.."

PROD=docker-compose.yml
DEV=docker-compose.dev.yml
ENV_FILE=.env
ENV_EXAMPLE=.env.example
FILES=("$PROD" "$DEV" Makefile package.json scripts/backup_mongodb.sh scripts/restore_mongodb.sh scripts/restore_media.sh scripts/deploy.sh)

die() { echo "Error: $*" >&2; exit 1; }
first_match() { perl -ne "if (/$2/) { print \$1; exit }" "$1"; }

is_unset_env() {
  case "${1:-}" in
    ''|change-me|YOUR_SECRET_HERE|YOUR_CRON_SECRET_HERE|*your-database-name*) return 0 ;;
    *) return 1 ;;
  esac
}

read_env_val() {
  local file="$1" key="$2"
  [ -f "$file" ] || return 0
  ENV_KEY="$key" perl -ne '
    if (/^\Q$ENV{ENV_KEY}\E=(.*)$/) {
      $v = $1;
      $v =~ s/\r$//;
      $val = $v;
    }
    END { print $val if defined $val }
  ' "$file"
}

gen_secret() {
  local bytes="$1"
  if command -v openssl >/dev/null 2>&1; then
    openssl rand -hex "$bytes"
  else
    LC_ALL=C tr -dc 'a-f0-9' </dev/urandom | head -c $(( bytes * 2 ))
  fi
}

set_env_val() {
  local file="$1" key="$2" val="$3"
  ENV_KEY="$key" ENV_VAL="$val" perl -0777 -i -pe '
    my $k = $ENV{ENV_KEY};
    my $v = $ENV{ENV_VAL};
    my $rep = "$k=$v";
    if (!s/^\Q$k\E=[^\r\n]*/$rep/m) {
      $_ .= "\n" if length && !/\n\z/;
      $_ .= "$rep\n";
    }
  ' "$file"
}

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
name="" prefix="" port="" dev_port="" db="" url="" dry_run=0 yes=0 skip_env=0 any_arg=0
while [ $# -gt 0 ]; do
  case "$1" in
    --name) [ $# -ge 2 ] || die "--name requires a value"; name="${2:-}"; shift ;;
    --prefix) [ $# -ge 2 ] || die "--prefix requires a value"; prefix="${2:-}"; shift ;;
    --port) [ $# -ge 2 ] || die "--port requires a value"; port="${2:-}"; shift ;;
    --dev-port) [ $# -ge 2 ] || die "--dev-port requires a value"; dev_port="${2:-}"; shift ;;
    --db) [ $# -ge 2 ] || die "--db requires a value"; db="${2:-}"; shift ;;
    --url) [ $# -ge 2 ] || die "--url requires a value"; url="${2:-}"; shift ;;
    --skip-env) skip_env=1 ;;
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

if [ "$any_arg" = 0 ] && [ -t 0 ] && [ "$yes" = 0 ] && [ "$dry_run" = 0 ]; then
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
cur_dev_db=${cur_name//-/_}
dev_db=${name//-/_}

project_changed=0
if [ "$name$prefix$port$dev_port$db$url" != "$cur_name$cur_prefix$cur_port$cur_dev_port$cur_db$cur_url" ]; then
  project_changed=1
fi

# ---- inspect .env
env_exists=0
[ -f "$ENV_FILE" ] && env_exists=1
env_changed=0

upd_mongo_user=0; new_mongo_user=""
upd_mongo_pass=0; new_mongo_pass=""; src_mongo_pass=""
upd_payload_secret=0; new_payload_secret=""; src_payload_secret=""
upd_cron_secret=0; new_cron_secret=""; src_cron_secret=""
upd_preview_secret=0; new_preview_secret=""; src_preview_secret=""
upd_resend_key=0; new_resend_key=""
upd_default_addr=0; new_default_addr=""
upd_db_url=0; new_db_url=""
upd_server_url=0; new_server_url=""

if [ "$skip_env" = 0 ]; then
  cur_mongo_user=$(read_env_val "$ENV_FILE" MONGO_ROOT_USERNAME)
  cur_mongo_pass=$(read_env_val "$ENV_FILE" MONGO_ROOT_PASSWORD)
  cur_payload_secret=$(read_env_val "$ENV_FILE" PAYLOAD_SECRET)
  cur_cron_secret=$(read_env_val "$ENV_FILE" CRON_SECRET)
  cur_preview_secret=$(read_env_val "$ENV_FILE" PREVIEW_SECRET)
  cur_resend_key=$(read_env_val "$ENV_FILE" RESEND_API_KEY)
  cur_default_addr=$(read_env_val "$ENV_FILE" DEFAULT_ADDRESS)
  cur_env_db_url=$(read_env_val "$ENV_FILE" DATABASE_URL)
  cur_env_server_url=$(read_env_val "$ENV_FILE" NEXT_PUBLIC_SERVER_URL)

  need_mongo_user=0; is_unset_env "$cur_mongo_user" && need_mongo_user=1
  need_mongo_pass=0; is_unset_env "$cur_mongo_pass" && need_mongo_pass=1
  need_payload_secret=0; is_unset_env "$cur_payload_secret" && need_payload_secret=1
  need_cron_secret=0; is_unset_env "$cur_cron_secret" && need_cron_secret=1
  need_preview_secret=0; is_unset_env "$cur_preview_secret" && need_preview_secret=1

  if is_unset_env "$cur_env_db_url" || { [ "$project_changed" = 1 ] && [ "$cur_env_db_url" = "mongodb://127.0.0.1/${cur_dev_db}" ]; }; then
    new_db_url="mongodb://127.0.0.1/${dev_db}"
    upd_db_url=1
  fi

  if [ "$env_exists" = 0 ] || [ -z "$cur_env_server_url" ] || { [ "$project_changed" = 1 ] && [ "$cur_env_server_url" = "http://localhost:${cur_dev_port}" ]; }; then
    new_server_url="http://localhost:${dev_port}"
    upd_server_url=1
  fi

  if [ "$env_exists" = 0 ] || [ "$need_mongo_user" = 1 ] || [ "$need_mongo_pass" = 1 ] \
     || [ "$need_payload_secret" = 1 ] || [ "$need_cron_secret" = 1 ] || [ "$need_preview_secret" = 1 ] \
     || [ "$upd_db_url" = 1 ] || [ "$upd_server_url" = 1 ]; then
    env_changed=1
  fi

  if [ "$env_changed" = 1 ]; then
    if [ -t 0 ] && [ "$yes" = 0 ] && [ "$dry_run" = 0 ]; then
      echo "Environment ($ENV_FILE):"
      if [ "$env_exists" = 0 ]; then
        echo "  $ENV_FILE not found — will create from $ENV_EXAMPLE."
      else
        echo "  $ENV_FILE found — filling missing values only (existing values kept)."
      fi
      [ "$need_mongo_user" = 0 ] && echo "  MONGO_ROOT_USERNAME: (already set)"
      [ "$need_mongo_pass" = 0 ] && echo "  MONGO_ROOT_PASSWORD: (already set)"
      [ "$need_payload_secret" = 0 ] && echo "  PAYLOAD_SECRET: (already set)"
      [ "$need_cron_secret" = 0 ] && echo "  CRON_SECRET: (already set)"
      [ "$need_preview_secret" = 0 ] && echo "  PREVIEW_SECRET: (already set)"

      if [ "$need_mongo_user" = 1 ]; then
        while true; do
          read -r -p "  MONGO_ROOT_USERNAME (URL-safe) [admin]: " reply
          new_mongo_user="${reply:-admin}"
          if [[ $new_mongo_user =~ ^[A-Za-z0-9._-]+$ ]]; then
            upd_mongo_user=1
            break
          fi
          echo "  Invalid username: use URL-safe letters, digits, '.', '_', or '-' only." >&2
        done
      fi

      if [ "$need_mongo_pass" = 1 ]; then
        while true; do
          read -r -s -p "  MONGO_ROOT_PASSWORD (URL-safe, Enter to auto-generate): " reply
          echo
          if [ -z "$reply" ]; then
            new_mongo_pass="$(gen_secret 16)"
            src_mongo_pass="(auto-generated)"
            upd_mongo_pass=1
            break
          elif [[ $reply =~ ^[A-Za-z0-9._-]+$ ]]; then
            new_mongo_pass="$reply"
            src_mongo_pass="(entered)"
            upd_mongo_pass=1
            break
          fi
          echo "  Invalid password: use URL-safe letters, digits, '.', '_', or '-' only." >&2
        done
      fi

      if [ "$need_payload_secret" = 1 ]; then
        read -r -s -p "  PAYLOAD_SECRET (Enter to auto-generate): " reply
        echo
        if [ -z "$reply" ]; then
          new_payload_secret="$(gen_secret 32)"
          src_payload_secret="(auto-generated)"
        else
          new_payload_secret="$reply"
          src_payload_secret="(entered)"
        fi
        upd_payload_secret=1
      fi

      if [ "$need_cron_secret" = 1 ]; then
        read -r -s -p "  CRON_SECRET (Enter to auto-generate): " reply
        echo
        if [ -z "$reply" ]; then
          new_cron_secret="$(gen_secret 32)"
          src_cron_secret="(auto-generated)"
        else
          new_cron_secret="$reply"
          src_cron_secret="(entered)"
        fi
        upd_cron_secret=1
      fi

      if [ "$need_preview_secret" = 1 ]; then
        read -r -s -p "  PREVIEW_SECRET (Enter to auto-generate): " reply
        echo
        if [ -z "$reply" ]; then
          new_preview_secret="$(gen_secret 32)"
          src_preview_secret="(auto-generated)"
        else
          new_preview_secret="$reply"
          src_preview_secret="(entered)"
        fi
        upd_preview_secret=1
      fi

      if [ "$env_exists" = 0 ]; then
        read -r -s -p "  RESEND_API_KEY (optional, Enter to skip): " reply
        echo
        if [ -n "$reply" ]; then
          new_resend_key="$reply"
          upd_resend_key=1
        fi
        read -r -p "  DEFAULT_ADDRESS (optional sender email, Enter to skip): " reply
        if [ -n "$reply" ]; then
          new_default_addr="$reply"
          upd_default_addr=1
        fi
      fi
      echo
    else
      if [ "$need_mongo_user" = 1 ]; then
        new_mongo_user="admin"
        upd_mongo_user=1
      fi
      if [ "$need_mongo_pass" = 1 ]; then
        new_mongo_pass="$(gen_secret 16)"
        src_mongo_pass="(auto-generated)"
        upd_mongo_pass=1
      fi
      if [ "$need_payload_secret" = 1 ]; then
        new_payload_secret="$(gen_secret 32)"
        src_payload_secret="(auto-generated)"
        upd_payload_secret=1
      fi
      if [ "$need_cron_secret" = 1 ]; then
        new_cron_secret="$(gen_secret 32)"
        src_cron_secret="(auto-generated)"
        upd_cron_secret=1
      fi
      if [ "$need_preview_secret" = 1 ]; then
        new_preview_secret="$(gen_secret 32)"
        src_preview_secret="(auto-generated)"
        upd_preview_secret=1
      fi
    fi
  fi
fi

if [ "$project_changed" = 0 ] && [ "$env_changed" = 0 ]; then
  echo "Nothing to change."; exit 0
fi

if [ "$project_changed" = 1 ]; then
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
fi

if [ "$env_changed" = 1 ]; then
  if [ "$env_exists" = 0 ]; then
    echo "Environment ($ENV_FILE will be created):"
  else
    echo "Environment ($ENV_FILE updates):"
  fi
  [ "$upd_mongo_user" = 1 ] && printf '  %-24s -> %s\n' MONGO_ROOT_USERNAME "$new_mongo_user"
  [ "$upd_mongo_pass" = 1 ] && printf '  %-24s -> %s\n' MONGO_ROOT_PASSWORD "$src_mongo_pass"
  [ "$upd_payload_secret" = 1 ] && printf '  %-24s -> %s\n' PAYLOAD_SECRET "$src_payload_secret"
  [ "$upd_cron_secret" = 1 ] && printf '  %-24s -> %s\n' CRON_SECRET "$src_cron_secret"
  [ "$upd_preview_secret" = 1 ] && printf '  %-24s -> %s\n' PREVIEW_SECRET "$src_preview_secret"
  [ "$upd_resend_key" = 1 ] && printf '  %-24s -> %s\n' RESEND_API_KEY "(entered)"
  [ "$upd_default_addr" = 1 ] && printf '  %-24s -> %s\n' DEFAULT_ADDRESS "$new_default_addr"
  [ "$upd_db_url" = 1 ] && printf '  %-24s -> %s\n' DATABASE_URL "$new_db_url"
  [ "$upd_server_url" = 1 ] && printf '  %-24s -> %s\n' NEXT_PUBLIC_SERVER_URL "$new_server_url"
  echo
fi

if [ "$dry_run" = 1 ]; then
  echo "(dry run, nothing written)"; exit 0
fi
if [ "$yes" = 0 ] && [ -t 0 ]; then
  read -r -p "Apply these changes? [y/N] " ok
  [[ $ok =~ ^[Yy]$ ]] || die "aborted"
fi

# ---- rewrite project files
if [ "$project_changed" = 1 ]; then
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
fi

# ---- create/update .env
if [ "$env_changed" = 1 ]; then
  if [ "$env_exists" = 0 ]; then
    if [ -f "$ENV_EXAMPLE" ]; then
      cp "$ENV_EXAMPLE" "$ENV_FILE"
    else
      : > "$ENV_FILE"
    fi
  fi
  [ "$upd_mongo_user" = 1 ] && set_env_val "$ENV_FILE" MONGO_ROOT_USERNAME "$new_mongo_user"
  [ "$upd_mongo_pass" = 1 ] && set_env_val "$ENV_FILE" MONGO_ROOT_PASSWORD "$new_mongo_pass"
  [ "$upd_payload_secret" = 1 ] && set_env_val "$ENV_FILE" PAYLOAD_SECRET "$new_payload_secret"
  [ "$upd_cron_secret" = 1 ] && set_env_val "$ENV_FILE" CRON_SECRET "$new_cron_secret"
  [ "$upd_preview_secret" = 1 ] && set_env_val "$ENV_FILE" PREVIEW_SECRET "$new_preview_secret"
  [ "$upd_resend_key" = 1 ] && set_env_val "$ENV_FILE" RESEND_API_KEY "$new_resend_key"
  [ "$upd_default_addr" = 1 ] && set_env_val "$ENV_FILE" DEFAULT_ADDRESS "$new_default_addr"
  [ "$upd_db_url" = 1 ] && set_env_val "$ENV_FILE" DATABASE_URL "$new_db_url"
  [ "$upd_server_url" = 1 ] && set_env_val "$ENV_FILE" NEXT_PUBLIC_SERVER_URL "$new_server_url"
  chmod 600 "$ENV_FILE"
fi

# ---- verify compose configs (dummy values stand in only when --skip-env left .env absent)
if command -v docker >/dev/null 2>&1; then
  if [ -f "$ENV_FILE" ]; then
    for f in "$PROD" "$DEV"; do
      docker compose -f "$f" config -q || die "$f is invalid after update"
    done
  else
    : > "$ENV_FILE"
    for f in "$PROD" "$DEV"; do
      if ! MONGO_ROOT_USERNAME=check MONGO_ROOT_PASSWORD=check docker compose -f "$f" config -q; then
        rm -f "$ENV_FILE"
        die "$f is invalid after rewrite"
      fi
    done
    rm -f "$ENV_FILE"
  fi
fi

echo "Done."
if [ "$project_changed" = 1 ]; then
  echo "Changed tracked files:"
  git status --short -- "${FILES[@]}" 2>/dev/null || true
fi
if [ "$env_changed" = 1 ]; then
  if [ "$env_exists" = 0 ]; then
    echo "Created $ENV_FILE (mode 600)."
  else
    echo "Updated $ENV_FILE (mode 600)."
  fi
fi
echo
echo "Next: make dev   (http://localhost:$dev_port)   |   on the server: make deploy"
