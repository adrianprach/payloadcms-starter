#!/usr/bin/env bash
# Deploy on the droplet: pull latest code, build the image, swap the container.
# The old container keeps serving while the new image builds, so downtime is
# only the few seconds it takes to restart.
#
#   ./scripts/deploy.sh            git pull + build + restart
#   ./scripts/deploy.sh --no-pull  build + restart current checkout
set -euo pipefail

cd "$(dirname "$0")/.."

if [ ! -f .env ]; then
  echo "Error: .env is missing. Create it from the template and fill in the secrets:" >&2
  echo "  cp .env.example .env && nano .env" >&2
  exit 1
fi
for var in MONGO_ROOT_USERNAME MONGO_ROOT_PASSWORD PAYLOAD_SECRET; do
  val=$(grep -E "^${var}=" .env | tail -n1 | cut -d= -f2-)
  case "$val" in
    ''|change-me|YOUR_SECRET_HERE) echo "Error: set $var in .env" >&2; exit 1 ;;
  esac
done

if [ "${1:-}" != "--no-pull" ]; then
  git pull --ff-only
fi

docker compose build starter_app
docker compose up -d --remove-orphans
docker image prune -f >/dev/null

docker compose ps
