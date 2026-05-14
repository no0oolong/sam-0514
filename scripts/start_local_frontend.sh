#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

export VITE_VIDEO_API_ENDPOINT="${VITE_VIDEO_API_ENDPOINT:-http://localhost:7263}"
export VITE_INFERENCE_API_ENDPOINT="${VITE_INFERENCE_API_ENDPOINT:-http://localhost:7263}"

cd "$ROOT_DIR/demo/frontend"

if ! command -v yarn >/dev/null 2>&1; then
  echo "yarn is required. Install it with: npm install -g yarn" >&2
  exit 1
fi

if [ ! -d node_modules ]; then
  echo "node_modules is missing. Run: cd demo/frontend && yarn install" >&2
  exit 1
fi

exec yarn dev --host 0.0.0.0 --port "${FRONTEND_PORT:-7262}"
