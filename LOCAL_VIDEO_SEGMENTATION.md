# SAM2 Local Video Segmentation

This repo already contains Meta's interactive SAM2 video demo. The local setup below
runs the backend directly on macOS so PyTorch can use Apple MPS, while the React/Vite
frontend talks to `localhost:7263`.

## 1. Install Python Dependencies

Use Python 3.10 or newer. On Apple Silicon, disable the CUDA extension build:

```bash
SAM2_BUILD_CUDA=0 pip install -e '.[interactive-demo]'
```

Install FFmpeg if your environment does not already provide it:

```bash
conda install -c conda-forge ffmpeg
```

## 2. Download SAM2 Checkpoints

```bash
cd checkpoints
./download_ckpts.sh
cd ..
```

The default local backend uses `MODEL_SIZE=base_plus`, which requires:

```text
checkpoints/sam2.1_hiera_base_plus.pt
```

You can switch models with `MODEL_SIZE=tiny`, `MODEL_SIZE=small`, or
`MODEL_SIZE=large`.

## 3. Install Frontend Dependencies

```bash
cd demo/frontend
yarn install
cd ../..
```

## 4. Check the Local Environment

```bash
python scripts/check_local_demo.py
```

The checker verifies the backend files, selected checkpoint, PyTorch import, GPU
backend availability, and PyAV import.

## 5. Start the Backend

```bash
scripts/start_local_backend.sh
```

Defaults:

```text
API_URL=http://localhost:7263
MODEL_SIZE=base_plus
DATA_PATH=demo/data
DEFAULT_VIDEO_PATH=gallery/05_default_juggle.mp4
MAX_UPLOAD_VIDEO_DURATION=10
```

If MPS crashes or memory is tight, retry on CPU:

```bash
SAM2_DEMO_FORCE_CPU_DEVICE=1 scripts/start_local_backend.sh
```

For longer uploads:

```bash
MAX_UPLOAD_VIDEO_DURATION=30 scripts/start_local_backend.sh
```

## 6. Start the Frontend

In another terminal:

```bash
scripts/start_local_frontend.sh
```

Open:

```text
http://localhost:7262
```

## How the Website Connects to SAM2

- The frontend uploads videos through GraphQL at `http://localhost:7263/graphql`.
- The backend stores/transcodes uploaded videos under `demo/data/uploads`.
- `startSession` calls `predictor.init_state(video_path)` and returns a session id.
- Add/remove clicks call `predictor.add_new_points_or_box(...)` and return the current
  frame mask.
- `Track objects` calls `/propagate_in_video`, which streams masks produced by
  `predictor.propagate_in_video(...)`.
- The frontend decodes RLE masks in `SAM2Model.ts` and renders them over the video.

## Useful Local URLs

```text
Frontend: http://localhost:7262
Backend health: http://localhost:7263/healthy
GraphQL: http://localhost:7263/graphql
Mask stream: http://localhost:7263/propagate_in_video
```
