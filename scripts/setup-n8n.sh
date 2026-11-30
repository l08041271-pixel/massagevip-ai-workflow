#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

if ! command -v docker >/dev/null 2>&1; then
  echo "Docker is required. Install Docker Engine and the Compose v2 plugin first." >&2
  exit 1
fi
if ! docker compose version >/dev/null 2>&1; then
  echo "Docker Compose v2 is required." >&2
  exit 1
fi
if ! command -v openssl >/dev/null 2>&1; then
  echo "OpenSSL is required to generate the n8n encryption key." >&2
  exit 1
fi

touch .env
chmod 600 .env
if ! grep -q '^N8N_ENCRYPTION_KEY=' .env; then
  key="$(openssl rand -hex 32)"
  printf '\n# Generated locally; never commit this file.\nN8N_ENCRYPTION_KEY=%s\n' "$key" >> .env
  echo "Generated N8N_ENCRYPTION_KEY in .env"
else
  echo "Keeping the existing N8N_ENCRYPTION_KEY"
fi

docker compose --profile n8n up -d n8n
echo
echo "n8n start requested. Check: docker compose --profile n8n ps"
echo "Open locally: http://127.0.0.1:5678"
