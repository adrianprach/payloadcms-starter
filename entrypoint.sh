#!/bin/sh
set -e

# When started as root, make sure the mounted media folder is writable by the
# app user, then drop privileges. Only chown when ownership is wrong, so large
# media folders don't slow down every restart.
if [ "$(id -u)" = "0" ]; then
  mkdir -p /app/public/media
  if [ "$(stat -c %u /app/public/media)" != "1001" ]; then
    chown -R nextjs:nodejs /app/public/media
  fi
  exec su-exec nextjs "$@"
fi

exec "$@"
