#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

export PYTORCH_ENABLE_MPS_FALLBACK="${PYTORCH_ENABLE_MPS_FALLBACK:-1}"
export APP_ROOT="${APP_ROOT:-$ROOT_DIR}"
export API_URL="${API_URL:-http://localhost:7263}"
export MODEL_SIZE="${MODEL_SIZE:-base_plus}"
export DATA_PATH="${DATA_PATH:-$ROOT_DIR/demo/data}"
export DEFAULT_VIDEO_PATH="${DEFAULT_VIDEO_PATH:-gallery/05_default_juggle.mp4}"
export MAX_UPLOAD_VIDEO_DURATION="${MAX_UPLOAD_VIDEO_DURATION:-10}"
export FFMPEG_NUM_THREADS="${FFMPEG_NUM_THREADS:-1}"
export VIDEO_ENCODE_CODEC="${VIDEO_ENCODE_CODEC:-libx264}"
export VIDEO_ENCODE_CRF="${VIDEO_ENCODE_CRF:-23}"
export VIDEO_ENCODE_FPS="${VIDEO_ENCODE_FPS:-24}"
export VIDEO_ENCODE_MAX_WIDTH="${VIDEO_ENCODE_MAX_WIDTH:-1280}"
export VIDEO_ENCODE_MAX_HEIGHT="${VIDEO_ENCODE_MAX_HEIGHT:-720}"
export VIDEO_ENCODE_VERBOSE="${VIDEO_ENCODE_VERBOSE:-False}"

python "$ROOT_DIR/scripts/check_local_demo.py"

cd "$ROOT_DIR/demo/backend/server"
exec gunicorn \
  --worker-class gthread app:app \
  --workers "${GUNICORN_WORKERS:-1}" \
  --threads "${GUNICORN_THREADS:-2}" \
  --bind "${GUNICORN_BIND:-0.0.0.0:7263}" \
  --timeout "${GUNICORN_TIMEOUT:-120}"
