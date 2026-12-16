#!/bin/sh
# Saves the production database to backups/ as one SQL file that restores into an empty D1 database.
# Schema and data are exported separately: D1's combined export inserts rows before the tables they reference exist.
set -eu
umask 077 # the file holds student personal data
mkdir -p backups
out="backups/navbharat-$(date +%Y-%m-%d-%H%M%S).sql"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
npx wrangler d1 export D1 --remote --no-data --output "$tmp/schema.sql" >/dev/null
npx wrangler d1 export D1 --remote --no-schema --output "$tmp/data.sql" >/dev/null
cat "$tmp/schema.sql" "$tmp/data.sql" >"$out"
echo "Saved $out"
